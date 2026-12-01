(function (root) {
  "use strict";

  var STORAGE_KEY = "budget_calculator_data_v1";
  var TERMS_STORAGE_KEY = "budget_calculator_terms_v1";

  function emptyState() {
    return { ingresos: [], gastos: [] };
  }

  function normalizeList(items, isExpense) {
    if (!Array.isArray(items)) return [];
    var clean = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item || typeof item !== "object") continue;
      var rawMonto = Number(item.monto);
      if (!Number.isFinite(rawMonto)) continue;
      var monto = Math.trunc(rawMonto);
      var desc = String(item.descripcion || "").trim().slice(0, 60);
      if (!desc || !Number.isSafeInteger(monto) || monto <= 0) continue;
      var entry = {
        id: String(item.id || Date.now() + "_" + i),
        descripcion: desc,
        monto: monto,
      };
      if (isExpense) {
        entry.tipo = item.tipo === "fijo" ? "fijo" : "variable";
        entry.es_hormiga = item.es_hormiga === true;
      }
      clean.push(entry);
    }
    return clean;
  }

  function loadBudget() {
    try {
      var raw = root.localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return emptyState();
      return {
        ingresos: normalizeList(parsed.ingresos, false),
        gastos: normalizeList(parsed.gastos, true),
      };
    } catch (_err) {
      return emptyState();
    }
  }

  function saveBudget(data) {
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("No se pudo guardar el presupuesto en localStorage:", err);
      }
      return false;
    }
  }

  function hasAcceptedTerms() {
    try {
      return root.localStorage.getItem(TERMS_STORAGE_KEY) === "1";
    } catch (_err) {
      return false;
    }
  }

  function saveAcceptedTerms(accepted) {
    try {
      if (accepted) {
        root.localStorage.setItem(TERMS_STORAGE_KEY, "1");
      } else {
        root.localStorage.removeItem(TERMS_STORAGE_KEY);
      }
      return true;
    } catch (err) {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("No se pudo guardar la aceptación de términos en localStorage:", err);
      }
      return false;
    }
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    TERMS_STORAGE_KEY: TERMS_STORAGE_KEY,
    loadBudget: loadBudget,
    saveBudget: saveBudget,
    hasAcceptedTerms: hasAcceptedTerms,
    saveAcceptedTerms: saveAcceptedTerms,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.BudgetStorage = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
