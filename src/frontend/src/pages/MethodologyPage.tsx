import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export function MethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">WQI & Risk Methodology</h1>
        <p className="text-muted-foreground">
          Understanding how Water Quality Index and disease risk are computed.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Water Quality Parameters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            The system analyzes six key water quality parameters aligned with CPCB/WHO guidelines:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 border rounded-lg">
              <p className="font-medium">pH</p>
              <p className="text-sm text-muted-foreground">Acidity/alkalinity level (6.5-8.5 ideal)</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Turbidity</p>
              <p className="text-sm text-muted-foreground">Water clarity in NTU (&lt;5 ideal)</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Dissolved Oxygen (DO)</p>
              <p className="text-sm text-muted-foreground">Oxygen content in mg/L (&gt;7 ideal)</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Nitrate</p>
              <p className="text-sm text-muted-foreground">Nitrogen compound in mg/L (&lt;10 ideal)</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Temperature</p>
              <p className="text-sm text-muted-foreground">Water temperature in °C (15-22 ideal)</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium">Total Coliform</p>
              <p className="text-sm text-muted-foreground">Bacterial count in CFU/100mL (&lt;1 ideal)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Water Quality Index (WQI) Calculation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Step 1: Parameter Classification</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Each parameter is classified into quality ranges (Good, Moderate, Poor, Critical) based on standard thresholds:
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Good</Badge>
                <span className="text-muted-foreground">Score: 100</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="default">Moderate</Badge>
                <span className="text-muted-foreground">Score: 60-80</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="default">Poor</Badge>
                <span className="text-muted-foreground">Score: 30-50</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="destructive">Critical</Badge>
                <span className="text-muted-foreground">Score: 0-10</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Step 2: Weighted Aggregation</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Each parameter score is multiplied by its weight, reflecting its importance to overall water quality:
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>pH</span>
                <span className="font-medium">10%</span>
              </div>
              <div className="flex justify-between">
                <span>Turbidity</span>
                <span className="font-medium">20%</span>
              </div>
              <div className="flex justify-between">
                <span>Dissolved Oxygen</span>
                <span className="font-medium">30%</span>
              </div>
              <div className="flex justify-between">
                <span>Nitrate</span>
                <span className="font-medium">15%</span>
              </div>
              <div className="flex justify-between">
                <span>Temperature</span>
                <span className="font-medium">10%</span>
              </div>
              <div className="flex justify-between">
                <span>Total Coliform</span>
                <span className="font-medium">15%</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Step 3: Final WQI</h3>
            <p className="text-sm text-muted-foreground">
              The final WQI is the sum of all weighted scores, normalized to a 0-100 scale. Higher values indicate better water quality.
            </p>
            <div className="mt-3 p-3 bg-muted rounded-lg">
              <code className="text-sm">
                WQI = (pH_score × 0.10) + (turbidity_score × 0.20) + (DO_score × 0.30) + (nitrate_score × 0.15) + (temp_score × 0.10) + (coliform_score × 0.15)
              </code>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Disease Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Disease risk is assessed using fixed threshold rules. The system evaluates each parameter and assigns a risk level:
          </p>

          <div className="space-y-3">
            <div className="p-3 border-l-4 border-destructive bg-destructive/5 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="destructive">High Risk</Badge>
              </div>
              <p className="text-sm">Triggered when:</p>
              <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                <li>Dissolved Oxygen ≤ 5.0 mg/L</li>
                <li>Total Coliform ≥ 50 CFU/100mL</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-primary bg-primary/5 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="default">Moderate Risk</Badge>
              </div>
              <p className="text-sm">Triggered when:</p>
              <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                <li>Turbidity ≥ 15 NTU</li>
                <li>Nitrate ≥ 10 mg/L</li>
                <li>pH ≤ 6.5 or pH ≥ 8.5</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-secondary bg-secondary/5 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary">Low Risk</Badge>
              </div>
              <p className="text-sm">
                All parameters within acceptable limits.
              </p>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Risk Explanation</h3>
            <p className="text-sm text-muted-foreground">
              Each risk assessment includes a detailed explanation listing which specific indicators triggered the risk level, helping you understand the primary concerns for that measurement.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Alert Generation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Alerts are automatically generated when a measurement results in a High disease risk level. These alerts:
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
            <li>Are linked to the specific measurement that triggered them</li>
            <li>Include severity level and descriptive message</li>
            <li>Appear in the Alerts Center as "Unread" until acknowledged</li>
            <li>Help you respond quickly to critical water quality issues</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
