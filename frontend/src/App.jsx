import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    age: 30,
    sex: "male",
    bmi: 26.5,
    children: 0,
    smoker: "no",
    region: "southeast",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: ["age", "children"].includes(name)
        ? parseInt(value || 0, 10)
        : name === "bmi"
          ? parseFloat(value || 0)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Erreur men l-API FastAPI");
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        "Ma 9dernach n-tasslo b l-Backend. T2ekked belli uvicorn khddam!",
      );
    } finally {
      setLoading(false);
    }
  };

  const riskBadgeColor = {
    Low: "bg-emerald-100 text-emerald-800 border-emerald-300",
    Moderate: "bg-amber-100 text-amber-800 border-amber-300",
    High: "bg-rose-100 text-rose-800 border-rose-300",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        {/* Formulaire */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            ML Regression • Random Forest
          </span>
          <h1 className="text-2xl font-bold mt-1 mb-2">
            Medical Insurance Predictor
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            Enter info of the patient to predict the charges
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Age (18 - 100)
                </label>
                <input
                  type="number"
                  name="age"
                  min="18"
                  max="100"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  BMI (Indice Masse)
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="bmi"
                  min="10"
                  max="65"
                  value={formData.bmi}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Children
                </label>
                <input
                  type="number"
                  name="children"
                  min="0"
                  max="10"
                  value={formData.children}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Sexe
                </label>
                <select
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="male">Homme (Male)</option>
                  <option value="female">Femme (Female)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Smoker
                </label>
                <select
                  name="smoker"
                  value={formData.smoker}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="no">(Non-fumeur)</option>
                  <option value="yes">(Fumeur)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Région
                </label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="northeast">Northeast</option>
                  <option value="northwest">Northwest</option>
                  <option value="southeast">Southeast</option>
                  <option value="southwest">Southwest</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 transition font-semibold py-2.5 rounded-lg text-sm cursor-pointer disabled:opacity-50"
            >
              {loading ? "Kay-7seb..." : "Twa9e3 l-Fatoura (Predict)"}
            </button>
          </form>

          {error && (
            <p className="mt-4 text-xs text-rose-400 bg-rose-950/50 border border-rose-800 p-3 rounded-lg">
              {error}
            </p>
          )}
        </div>

        {/* Resultat */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
              Model Prediction
            </h2>

            {result ? (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    Coût Annuel Estimé
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                      riskBadgeColor[result.risk_level]
                    }`}
                  >
                    Risque: {result.risk_level}
                  </span>
                </div>

                <div className="text-4xl font-extrabold text-white mt-2">
                  ${result.predicted_charges.toLocaleString()}
                  <span className="text-sm font-normal text-slate-400">
                    {" "}
                    / an
                  </span>
                </div>

                <div className="mt-6 p-4 bg-slate-900 rounded-lg border border-slate-800 text-xs text-slate-300 space-y-2">
                  <p className="font-semibold text-indigo-400">
                    Statistiques :
                  </p>
                  <p>
                    • <strong>Smoking :</strong>{" "}
                    {formData.smoker === "yes"
                      ? "Fumeur kay-rfe3 l-fatoura b akbar nisba f l-dataset."
                      : "Non-fumeur kay-khalli t-taklifa f l-mostawa l-3adi."}
                  </p>
                  <p>
                    • <strong>BMI ({formData.bmi}) :</strong>{" "}
                    {formData.bmi >= 30
                      ? "BMI >= 30 m3a tadkhin kay-n9ez l-fatoura l +33,000$."
                      : "BMI f l-7oudoud l-motawassita."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-16 text-center text-slate-500 text-sm">
                Fill the Form on the lefts and click{" "}
                <span className="text-slate-300 font-medium">Predict</span> To
                show the result of the prediction.
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-500 border-t border-slate-800 pt-3 mt-6">
            Modèle: RandomForestRegressor (R² ≈ 0.88) • Backend: FastAPI
          </div>
        </div>
      </div>
    </div>
  );
}
