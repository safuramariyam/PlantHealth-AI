import React from "react";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Droplets,
  Leaf,
  TestTube,
  Mountain,
} from "lucide-react";

interface NutrientLevel {
  value: number | string;
  unit: string;
  status: string;
  optimal_range: string;
}

interface SoilAnalysisResultsProps {
  soilData: any; // Using 'any' for flexibility with backend shape
  healthScore: number;
  status: "healthy" | "warning" | "critical";
  imageUrl: string;
}

export default function SoilAnalysisResults({
  soilData,
  healthScore,
  status,
  imageUrl,
}: SoilAnalysisResultsProps) {
  // Defensive: check for the presence of nutrient_levels
  const nutrientLevels = soilData?.nutrient_levels ?? {};
  const physicalProps = soilData?.physical_properties ?? {};
  const nutrients = {
    nitrogen: nutrientLevels.nitrogen ?? {
      value: "N/A",
      unit: "",
      status: "",
      optimal_range: "",
    },
    phosphorus: nutrientLevels.phosphorus ?? {
      value: "N/A",
      unit: "",
      status: "",
      optimal_range: "",
    },
    potassium: nutrientLevels.potassium ?? {
      value: "N/A",
      unit: "",
      status: "",
      optimal_range: "",
    },
    ph: nutrientLevels.ph ?? {
      value: "N/A",
      unit: "",
      status: "",
      optimal_range: "",
    },
    organicMatter: nutrientLevels.organic_matter ?? {
      value: "N/A",
      unit: "",
      status: "",
      optimal_range: "",
    },
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case "warning":
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      case "critical":
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-green-600 bg-green-100 border-green-200";
      case "warning":
        return "text-yellow-600 bg-yellow-100 border-yellow-200";
      case "critical":
        return "text-red-600 bg-red-100 border-red-200";
      default:
        return "text-gray-600 bg-gray-100 border-gray-200";
    }
  };

  const getpHColor = (ph: number | string) => {
    if (typeof ph === "number") {
      if (ph >= 6.0 && ph <= 7.5) return "text-green-600";
      if (ph >= 5.5 && ph <= 8.0) return "text-yellow-600";
      return "text-red-600";
    }
    return "text-gray-600";
  };

  const getNutrientColor = (value: number | string) => {
    if (typeof value === "number") {
      if (value >= 60) return "bg-green-500";
      if (value >= 40) return "bg-yellow-500";
      return "bg-red-500";
    }
    return "bg-gray-500";
  };

  const getDrainageColor = (drainage: string) => {
    switch (drainage) {
      case "good":
      case "excellent":
        return "text-green-600 bg-green-100";
      case "adequate":
        return "text-yellow-600 bg-yellow-100";
      case "poor":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  // If nutrient_levels are missing, show a fallback
  if (!soilData?.nutrient_levels) {
    return (
      <div className="w-full max-w-2xl mx-auto p-8 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 text-center">
        Soil analysis data not available.
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-start space-x-6">
          <img
            src={imageUrl}
            alt="Soil analysis"
            className="w-32 h-32 object-cover rounded-lg shadow-md"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              {getStatusIcon(status)}
              <h2 className="text-2xl font-bold text-gray-800">
                Soil Analysis Complete
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                  status
                )}`}
              >
                {status.toUpperCase()}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-gray-600">Soil Health Score:</span>
                <span
                  className={`text-3xl font-bold ${
                    healthScore >= 75
                      ? "text-green-600"
                      : healthScore >= 55
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {healthScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${
                    healthScore >= 75
                      ? "bg-green-500"
                      : healthScore >= 55
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${healthScore}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-sm text-gray-600">Soil Type</div>
                <div className="font-semibold text-gray-800">
                  {soilData.soil_type ?? "N/A"}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">pH Level</div>
                <div
                  className={`font-semibold ${getpHColor(nutrients.ph.value)}`}
                >
                  {nutrients.ph.value}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Drainage</div>
                <div
                  className={`px-2 py-1 rounded text-xs font-medium ${getDrainageColor(
                    physicalProps.drainage
                  )}`}
                >
                  {physicalProps.drainage?.toUpperCase?.() ?? "N/A"}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Organic Matter</div>
                <div className="font-semibold text-gray-800">
                  {nutrients.organicMatter.value} {nutrients.organicMatter.unit}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Nutrient Analysis */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Leaf className="w-6 h-6 text-green-500" />
            <h3 className="text-xl font-bold text-gray-800">
              Nutrient Analysis
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Nitrogen (N)
                </span>
                <span className="text-sm font-semibold">
                  {nutrients.nitrogen.value} {nutrients.nitrogen.unit} (
                  {nutrients.nitrogen.status})
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${getNutrientColor(
                    nutrients.nitrogen.value
                  )}`}
                  style={{
                    width:
                      typeof nutrients.nitrogen.value === "number"
                        ? `${nutrients.nitrogen.value}%`
                        : "0%",
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Phosphorus (P)
                </span>
                <span className="text-sm font-semibold">
                  {nutrients.phosphorus.value} {nutrients.phosphorus.unit} (
                  {nutrients.phosphorus.status})
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${getNutrientColor(
                    nutrients.phosphorus.value
                  )}`}
                  style={{
                    width:
                      typeof nutrients.phosphorus.value === "number"
                        ? `${nutrients.phosphorus.value}%`
                        : "0%",
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Potassium (K)
                </span>
                <span className="text-sm font-semibold">
                  {nutrients.potassium.value} {nutrients.potassium.unit} (
                  {nutrients.potassium.status})
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-1000 ${getNutrientColor(
                    nutrients.potassium.value
                  )}`}
                  style={{
                    width:
                      typeof nutrients.potassium.value === "number"
                        ? `${Math.min(
                            100,
                            (nutrients.potassium.value / 300) * 100
                          )}%` // 300 is Potassium's max
                        : "0%",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Soil Properties */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Mountain className="w-6 h-6 text-amber-500" />
            <h3 className="text-xl font-bold text-gray-800">Soil Properties</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <TestTube className="w-5 h-5 text-blue-500" />
                <span className="font-medium text-gray-700">pH Level</span>
              </div>
              <span
                className={`font-bold text-lg ${getpHColor(
                  nutrients.ph.value
                )}`}
              >
                {nutrients.ph.value} {nutrients.ph.unit}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Leaf className="w-5 h-5 text-green-500" />
                <span className="font-medium text-gray-700">
                  Organic Matter
                </span>
              </div>
              <span className="font-bold text-lg text-gray-800">
                {nutrients.organicMatter.value} {nutrients.organicMatter.unit}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Droplets className="w-5 h-5 text-blue-500" />
                <span className="font-medium text-gray-700">Drainage</span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getDrainageColor(
                  physicalProps.drainage
                )}`}
              >
                {physicalProps.drainage?.toUpperCase?.() ?? "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <h3 className="text-xl font-bold text-gray-800">
            Improvement Recommendations
          </h3>
        </div>
        <div className="space-y-3">
          {(soilData.recommendations ?? []).map(
            (rec: string, index: number) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border-l-4 border-green-400"
              >
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <span className="text-green-700">{rec}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* pH Guide */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">pH Level Guide</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded">
            <span className="text-sm">Highly Acidic (4.0-5.0)</span>
            <div className="w-32 h-4 bg-red-500 rounded"></div>
          </div>
          <div className="flex items-center justify-between p-2 rounded">
            <span className="text-sm">Moderately Acidic (5.0-6.0)</span>
            <div className="w-32 h-4 bg-orange-500 rounded"></div>
          </div>
          <div className="flex items-center justify-between p-2 rounded bg-green-50">
            <span className="text-sm font-medium">Optimal Range (6.0-7.5)</span>
            <div className="w-32 h-4 bg-green-500 rounded"></div>
          </div>
          <div className="flex items-center justify-between p-2 rounded">
            <span className="text-sm">Moderately Alkaline (7.5-8.5)</span>
            <div className="w-32 h-4 bg-blue-500 rounded"></div>
          </div>
          <div className="flex items-center justify-between p-2 rounded">
            <span className="text-sm">Highly Alkaline (8.5+)</span>
            <div className="w-32 h-4 bg-purple-500 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
