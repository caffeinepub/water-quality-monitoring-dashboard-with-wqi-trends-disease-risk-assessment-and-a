import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Nat8 "mo:core/Nat8";
import Nat64 "mo:core/Nat64";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";

actor {
  // Risk level types
  type RiskLevel = { #Low; #Moderate; #High };
  type AlertStatus = { #Unread; #Acknowledged };
  type ParameterRange = { #Good; #Moderate; #Poor; #Critical };
  type MeasurementId = Nat;
  type AlertId = Nat;

  type Measurement = {
    id : MeasurementId;
    timestamp : Time.Time;
    locationLabel : Text;
    pH : Float;
    turbidity : Float;
    DO : Float;
    nitrate : Float;
    temp : Float;
    coliform : Float;
    wqi : Float;
    wqiFactors : WQIFactors;
    diseaseRisk : RiskLevel;
    riskExplanation : Text;
  };

  type Alert = {
    id : AlertId;
    measurementId : MeasurementId;
    timestamp : Time.Time;
    severity : RiskLevel;
    message : Text;
    status : AlertStatus;
  };

  type WQIFactors = {
    phScore : Float;
    turbidityScore : Float;
    doScore : Float;
    nitrateScore : Float;
    tempScore : Float;
    coliformScore : Float;
  };

  module RiskLevel {
    public func compare(level1 : RiskLevel, level2 : RiskLevel) : Order.Order {
      func riskLevelToNat8(level : RiskLevel) : Nat8 {
        switch (level) {
          case (#High) { 2 };
          case (#Moderate) { 1 };
          case (#Low) { 0 };
        };
      };
      Nat8.compare(riskLevelToNat8(level1), riskLevelToNat8(level2));
    };

    public func riskLevelToText(level : RiskLevel) : Text {
      switch (level) {
        case (#High) { "High" };
        case (#Moderate) { "Moderate" };
        case (#Low) { "Low" };
      };
    };
  };

  // Persistent state
  let measurements = Map.empty<MeasurementId, Measurement>();
  let alerts = Map.empty<AlertId, Alert>();

  // Counters
  var measurementIdCounter = 0;
  var alertIdCounter = 0;

  public query ({ caller }) func getMeasurement(id : Nat) : async ?Measurement {
    measurements.get(id);
  };

  public query ({ caller }) func listMeasurements() : async [Measurement] {
    let iter = measurements.values();
    let reversedArray = iter.toArray().sort(
      func(m1, m2) { Int.compare(m2.timestamp, m1.timestamp) }
    );
    reversedArray;
  };

  public query ({ caller }) func getAlertsByStatus(status : AlertStatus) : async [Alert] {
    let iter = alerts.values();
    let filteredArray = iter.toArray().filter(
      func(a) { a.status == status }
    );
    filteredArray;
  };

  public shared ({ caller }) func acknowledgeAlert(alertId : Nat) : async () {
    switch (alerts.get(alertId)) {
      case (null) { Runtime.trap("Alert not found") };
      case (?alert) {
        let updatedAlert = {
          id = alert.id;
          measurementId = alert.measurementId;
          timestamp = alert.timestamp;
          severity = alert.severity;
          message = alert.message;
          status = #Acknowledged;
        };
        alerts.add(alertId, updatedAlert);
      };
    };
  };

  public shared ({ caller }) func createMeasurement(
    timestamp : Time.Time,
    locationLabel : Text,
    pH : Float,
    turbidity : Float,
    DO : Float,
    nitrate : Float,
    temp : Float,
    coliform : Float,
  ) : async MeasurementId {
    let wqiFactors = calculateWQIScores(pH, turbidity, DO, nitrate, temp, coliform);
    let wqi = calculateFinalWQI(wqiFactors);

    let (diseaseRisk, riskExplanation, generatedAlert) = assessDiseaseRisk(pH, turbidity, DO, nitrate, coliform);

    let measurementId = measurementIdCounter;
    measurementIdCounter += 1;

    let measurement : Measurement = {
      id = measurementId;
      timestamp;
      locationLabel;
      pH;
      turbidity;
      DO;
      nitrate;
      temp;
      coliform;
      wqi;
      wqiFactors;
      diseaseRisk;
      riskExplanation;
    };

    measurements.add(measurementId, measurement);

    // Store generated alert if any
    switch (generatedAlert) {
      case (null) {};
      case (?alert) {
        let alertId = alertIdCounter;
        alertIdCounter += 1;
        let alertWithId = {
          id = alertId;
          measurementId = alert.measurementId;
          timestamp = alert.timestamp;
          severity = alert.severity;
          message = alert.message;
          status = alert.status;
        };
        alerts.add(alertId, alertWithId);
      };
    };
    measurementId;
  };

  public shared ({ caller }) func deleteMeasurement(id : MeasurementId) : async () {
    if (not measurements.containsKey(id)) {
      Runtime.trap("Measurement does not exist.");
    };
    measurements.remove(id);
  };

  func calculateWQIScores(
    pH : Float,
    turbidity : Float,
    DO : Float,
    nitrate : Float,
    temp : Float,
    coliform : Float,
  ) : WQIFactors {
    let phScore : Float = switch (classifyPH(pH)) {
      case (#Good) { 100 };
      case (#Moderate) { 80 };
      case (#Poor) { 50 };
      case (#Critical) { 10 };
    };

    let turbidityScore : Float = switch (classifyTurbidity(turbidity)) {
      case (#Good) { 100 };
      case (#Moderate) { 75 };
      case (#Poor) { 40 };
      case (#Critical) { 5 };
    };

    let doScore : Float = switch (classifyDO(DO)) {
      case (#Good) { 100 };
      case (#Moderate) { 75 };
      case (#Poor) { 40 };
      case (#Critical) { 5 };
    };

    let nitrateScore : Float = switch (classifyNitrate(nitrate)) {
      case (#Good) { 100 };
      case (#Moderate) { 80 };
      case (#Poor) { 40 };
      case (#Critical) { 0 };
    };

    let tempScore : Float = switch (classifyTemp(temp)) {
      case (#Good) { 100 };
      case (#Moderate) { 75 };
      case (#Poor) { 40 };
      case (#Critical) { 5 };
    };

    let coliformScore : Float = switch (classifyColiform(coliform)) {
      case (#Good) { 100 };
      case (#Moderate) { 60 };
      case (#Poor) { 30 };
      case (#Critical) { 0 };
    };

    {
      phScore;
      turbidityScore;
      doScore;
      nitrateScore;
      tempScore;
      coliformScore;
    };
  };

  func calculateFinalWQI(wqiFactors : WQIFactors) : Float {
    let weights = {
      ph = 0.1;
      turbidity = 0.2;
      dissolvedOxygen = 0.3;
      nitrate = 0.15;
      temp = 0.1;
      coliform = 0.15;
    };

    let totalWeightedScore = (
      wqiFactors.phScore * weights.ph +
      wqiFactors.turbidityScore * weights.turbidity +
      wqiFactors.doScore * weights.dissolvedOxygen +
      wqiFactors.nitrateScore * weights.nitrate +
      wqiFactors.tempScore * weights.temp +
      wqiFactors.coliformScore * weights.coliform
    );

    totalWeightedScore / (
      weights.ph + weights.turbidity + weights.dissolvedOxygen + weights.nitrate + weights.temp + weights.coliform
    );
  };

  func assessDiseaseRisk(
    pH : Float,
    turbidity : Float,
    DO : Float,
    nitrate : Float,
    coliform : Float,
  ) : (RiskLevel, Text, ?Alert) {
    var riskLevel : RiskLevel = #Low;
    var explanation = "All measurements are within acceptable limits.\n";
    let alertThreshold = 50.0;

    if (DO <= 5.0) {
      riskLevel := #High;
      explanation #= "Low dissolved oxygen: " # DO.toText() # " mg/L. ";
    };
    if (coliform >= 50.0) {
      riskLevel := #High;
      explanation #= "High coliform bacteria: " # coliform.toText() # " CFU/100mL. ";
    };
    if (turbidity >= 15.0) {
      riskLevel := #Moderate;
      explanation #= "Elevated turbidity: " # turbidity.toText() # " NTU. ";
    };
    if (nitrate >= 10.0) {
      riskLevel := #Moderate;
      explanation #= "High nitrate: " # nitrate.toText() # " mg/L. ";
    };

    if (pH <= 6.5 or pH >= 8.5) {
      riskLevel := #Moderate;
      explanation #= "pH out of safe range: " # pH.toText() # ". ";
    };

    if (riskLevel == #High) {
      let alert : Alert = {
        id = 0;
        measurementId = 0;
        timestamp = Time.now();
        severity = riskLevel;
        message = "Critical disease risk detected! Measurement contains values above threshold (" # alertThreshold.toText() # ")";
        status = #Unread;
      };
      (riskLevel, explanation, ?alert);
    } else {
      (riskLevel, explanation, null);
    };
  };

  func classifyPH(pH : Float) : ParameterRange {
    if (pH >= 6.5 and pH <= 8.5) { return #Good };
    if (pH >= 6.0 and pH <= 9.0) { return #Moderate };
    if (pH >= 5.0 and pH <= 10.0) { return #Poor };
    #Critical;
  };

  func classifyTurbidity(turbidity : Float) : ParameterRange {
    if (turbidity <= 5) { #Good } else if (turbidity <= 10) { #Moderate } else if (turbidity <= 20) { #Poor } else {
      #Critical;
    };
  };

  func classifyDO(doVal : Float) : ParameterRange {
    if (doVal >= 7) { #Good } else if (doVal >= 5) { #Moderate } else if (doVal >= 3) { #Poor } else { #Critical };
  };

  func classifyNitrate(nitrate : Float) : ParameterRange {
    if (nitrate <= 5) { #Good } else if (nitrate <= 10) { #Moderate } else if (nitrate <= 20) { #Poor } else {
      #Critical;
    };
  };

  func classifyTemp(temp : Float) : ParameterRange {
    if (temp >= 15 and temp <= 22) { return #Good };
    if (temp >= 12 and temp <= 25) { return #Moderate };
    #Poor;
  };

  func classifyColiform(coliform : Float) : ParameterRange {
    if (coliform <= 1) { #Good } else if (coliform <= 10) { #Moderate } else if (coliform <= 50) { #Poor } else {
      #Critical;
    };
  };
};
