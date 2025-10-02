import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const ResumenDiarioPage = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Resumen Diario de Boletas</h2>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Generar Resumen Diario</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg border-muted bg-surface/50">
            <div className="flex flex-col items-center text-center text-muted-foreground">
              <FileText className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-semibold">Función Próximamente</h3>
              <p className="mt-2 text-sm">
                Aquí podrás generar y consultar los resúmenes diarios de boletas electrónicas.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResumenDiarioPage;
