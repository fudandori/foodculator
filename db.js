const alimentosDB = {
    // --- PRODUCTOS POR UNIDAD / RACIÓN ---
    "huevo_m": {
        nombre: "Huevo Talla M (1 ud ~50g)",
        kcal: 75, prot: 6.3, grasas: 5.5, gsat: 1.5, carbs: 0.0, sugar: 0.0, precio: 0.25
    },
    "capsula_cafe": {
        nombre: "Cápsula Café (1 ud)",
        kcal: 1, prot: 0.0, grasas: 0.0, gsat: 0.0, carbs: 0.5, sugar: 0.0, precio: 0.14
    },
    "tomate_pera": {
        nombre: "Tomate Pera (1 unidad)",
        kcal: 19, prot: 0.9, grasas: 0.2, gsat: 0.0, carbs: 3.5, sugar: 3.2, precio: 0.24
    },
    "apio_fresco": {
        nombre: "Apio Fresco (1 trozo)",
        kcal: 2, prot: 0.1, grasas: 0.0, gsat: 0.0, carbs: 0.4, sugar: 0.2, precio: 0.1643
    },

    // --- PRODUCTOS POR PESO (Valores por 100g) ---
    "almendra_natural": {
        nombre: "Almendra Natural (Peso)",
        kcal: 642, prot: 25.2, grasas: 54.8, gsat: 4.2, carbs: 5.9, sugar: 5.9, precio: 1.20
    },
    "nueces_peladas": {
        nombre: "Nueces sin cáscara (Peso)",
        kcal: 716, prot: 17.0, grasas: 69.6, gsat: 6.0, carbs: 2.2, sugar: 1.7, precio: 1.30
    },
    "cacahuete_polvo": {
        nombre: "Cacahuete en Polvo Desgrasado (Peso)",
        kcal: 416, prot: 46.7, grasas: 13.2, gsat: 1.7, carbs: 21.0, sugar: 10.0, precio: 1.375
    },
    "aove": {
        nombre: "Aceite de Oliva Virgen Extra (Peso)",
        kcal: 888, prot: 0.0, grasas: 100.0, gsat: 15.0, carbs: 0.0, sugar: 0.0, precio: 0.5054
    },
    "bebida_soja_uht": {
        nombre: "Bebida Soja UHT (Hacendado)",
        kcal: 36, prot: 3.4, grasas: 1.9, gsat: 0.3, carbs: 1.2, sugar: 0.6, precio: 0.09
    },
    "cacao_puro": {
        nombre: "Cacao Puro Desgrasado",
        kcal: 375, prot: 25.5, grasas: 16.0, gsat: 10.2, carbs: 16.3, sugar: 0.7, precio: 1.868
    },
    "garbanzos_seco": {
        nombre: "Garbanzos (Seco)",
        kcal: 348, prot: 18.6, grasas: 6.1, gsat: 0.4, carbs: 47.5, sugar: 6.0, precio: 0.22
    },
    "lentejas_seco": {
        nombre: "Lentejas (Seco)",
        kcal: 320, prot: 24.5, grasas: 1.2, gsat: 0.2, carbs: 48.1, sugar: 1.3, precio: 0.21
    },
    "arroz_vaporizado": {
        nombre: "Arroz Vaporizado (Seco)",
        kcal: 345, prot: 7.9, grasas: 0.7, gsat: 0.2, carbs: 76.0, sugar: 0.6, precio: 0.155
    },
    "yogur_proteinas": {
        nombre: "Yogur Proteínas Fresa/Plátano",
        kcal: 48, prot: 7.0, grasas: 0.4, gsat: 0.2, carbs: 4.2, sugar: 3.9, precio: 0.25
    },
    "pan_integral": {
        nombre: "Pan 100% Integral",
        kcal: 249, prot: 11.3, grasas: 4.8, gsat: 0.8, carbs: 36.0, sugar: 2.6, precio: 0.2715
    },
    "guisantes_cong": {
        nombre: "Guisantes Congelados",
        kcal: 82, prot: 6.0, grasas: 0.4, gsat: 0.2, carbs: 11.0, sugar: 2.8, precio: 0.165
    },
    "arandanos_cong": {
        nombre: "Arándanos Congelados",
        kcal: 52, prot: 0.7, grasas: 0.0, gsat: 0.0, carbs: 11.0, sugar: 10.0, precio: 0.145
    },
    "chia_semillas": {
        nombre: "Semillas de Chía",
        kcal: 464, prot: 22.0, grasas: 34.0, gsat: 4.0, carbs: 2.3, sugar: 0.4, precio: 0.97
    },
    "avena_extra_suave": {
        nombre: "Copos de Avena Extra Suaves",
        kcal: 373, prot: 13.5, grasas: 7.0, gsat: 1.3, carbs: 58.7, sugar: 0.7, precio: 0.1688
    },
    "pisto_verduras": {
        nombre: "Pisto de Verduras (Ratatouille)",
        kcal: 60, prot: 1.7, grasas: 2.2, gsat: 0.3, carbs: 7.2, sugar: 5.6, precio: 0.4667
    },
    "salteado_verduras": {
        nombre: "Salteado de Verduras Asadas",
        kcal: 46, prot: 1.8, grasas: 0.1, gsat: 0.0, carbs: 8.0, sugar: 6.6, precio: 0.425
    },
    "ensalada_variada": {
        nombre: "Ensalada Variada",
        kcal: 18, prot: 1.0, grasas: 0.5, gsat: 0.2, carbs: 2.3, sugar: 0.8, precio: 0.9334
    },
    "queso_fresco_batido": {
        nombre: "Queso Fresco Batido 0%",
        kcal: 46, prot: 8.0, grasas: 0.5, gsat: 0.1, carbs: 3.5, sugar: 3.5, precio: 0.22
    }
};

/**
 * Recupera el menú del día actual desde Firebase.
 * @returns {Array} - Los items guardados o un array vacío si no hay nada.
 */
async function cargarMenuDelDia() {
    const user = firebase.auth().currentUser;
    if (!user) return [];

    const hoy = new Date().toISOString().split('T')[0];
    const uid = user.uid;
    const menuRef = firebase.database().ref(`usuarios/${uid}/historial/${hoy}`);

    try {
        const snapshot = await menuRef.once('value');
        const data = snapshot.val();
        menuDiario = data && data.items ? data.items : [];
        actualizar()
    } catch (error) {
        console.error("Error al cargar de Firebase:", error);
        return [];
    }
}

/**
 * Sobrescribe el menú del día con el estado actual de la tabla.
 * @param {Array} menuData - El array completo actual de la UI.
 */
async function sobrescribirMenuEnFirebase(menuData) {
    const user = firebase.auth().currentUser;
    if (!user) return;

    const hoy = new Date().toISOString().split('T')[0];
    const uid = user.uid;
    const menuRef = firebase.database().ref(`usuarios/${uid}/historial/${hoy}`);

    try {
        // Aquí usamos .set() en lugar de transaction porque queremos 
        // que la versión de la UI sea la "verdad absoluta".
        await menuRef.set({
            items: menuData,
            ultimaActualizacion: firebase.database.ServerValue.TIMESTAMP
        });
        console.log("Menú sincronizado (sobrescrito) con éxito.");
    } catch (error) {
        console.error("Error al sobrescribir:", error);
        alert("Error al guardar cambios.");
    }
}