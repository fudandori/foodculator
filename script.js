const LIMITES = { kcal: 1500, prot: 100, grasas: 50, gsat: 20, sugar: 25, carbs: 150, precio: 5.00 };

let menuDiario = [];
const selectEl = document.getElementById('food-select');

// Poblar el select desde la DB
Object.keys(alimentosDB)
    .sort((a, b) => alimentosDB[a].nombre.localeCompare(alimentosDB[b].nombre))
    .forEach(key => {
        let opt = document.createElement('option');
        opt.value = key;
        opt.textContent = alimentosDB[key].nombre;
        selectEl.appendChild(opt);
    });

document.getElementById('add-btn').addEventListener('click', () => {
    const key = selectEl.value;
    const g = parseFloat(document.getElementById('amount-input').value);
    if (!key || isNaN(g)) return;

    const f = alimentosDB[key];

    // Determinamos si el precio se calcula por unidad o por peso
    const esUnidad = key === "huevo_m" || key === "lomo_cerdo_fresco" || key === "aguacate_media_pieza" || key === "nocilla_fit_casera" || key === "pan_integral_100";

    menuDiario.push({
        id: Date.now(),
        nombre: f.nombre,
        cantidad: g,
        kcal: (f.kcal * g) / 100,
        prot: (f.prot * g) / 100,
        grasas: (f.grasas * g) / 100, // Nuevo campo
        gsat: (f.gsat * g) / 100,
        carbs: (f.carbs * g) / 100,
        sugar: (f.sugar * g) / 100,
        precio: esUnidad ? (f.precio * g) : (f.precio * g) / 100
    });
    actualizar();
});

function actualizar() {
    const body = document.getElementById('menu-body');
    body.innerHTML = '';
    let t = { kcal: 0, prot: 0, grasas: 0, gsat: 0, carbs: 0, sugar: 0, price: 0 };

    menuDiario.forEach(i => {
        t.kcal += i.kcal; t.prot += i.prot; t.grasas += i.grasas; t.gsat += i.gsat;
        t.carbs += i.carbs; t.sugar += i.sugar; t.price += i.precio;

        body.innerHTML += `
            <tr>
                <td>${i.nombre}</td>
                <td>${i.cantidad}</td>
                <td>${i.kcal.toFixed(0)}</td>
                <td>${i.prot.toFixed(1)}g</td>
                <td>${i.grasas.toFixed(1)}g</td>
                <td>${i.gsat.toFixed(1)}g</td>
                <td>${i.carbs.toFixed(1)}g</td>
                <td>${i.sugar.toFixed(1)}g</td>
                <td>${i.precio.toFixed(2)}€</td>
                <td><button class="remove-btn" onclick="eliminar(${i.id})">x</button></td>
            </tr>`;
    });

    /**
         * @param {string} id - ID del span de valor
         * @param {string} idPerc - ID del span de porcentaje
         * @param {number} actual - Valor actual sumado
         * @param {number} limite - Valor límite en LIMITES
         * @param {boolean} esMinimo - Si es TRUE, el 80% activa el verde (Proteína)
         */
    const pintar = (id, idPerc, actual, limite, esMinimo = false) => {
        const el = document.getElementById(id);
        const elP = document.getElementById(idPerc);
        if (!el) return;

        const p = (actual / limite * 100).toFixed(1);
        el.textContent = actual.toFixed(1);
        if (elP) elP.textContent = p;

        const parent = el.parentElement;
        parent.classList.remove('over-limit', 'meta-ok');

        if (esMinimo) {
            // Lógica para PROTEÍNA (Foco en llegar al rango bueno)
            if (actual < limite * 0.8) {
                parent.classList.add('over-limit'); // Rojo: Insuficiente (<80g)
            } else {
                parent.classList.add('meta-ok');    // Verde: Rango óptimo (>=80g)
            }
        } else {
            // Lógica para el RESTO (Foco en no pasarse)
            if (actual > limite) {
                parent.classList.add('over-limit'); // Rojo: Te has pasado
            } else {
                parent.classList.add('meta-ok');    // Verde: Estás cerca del límite pero bajo control
            }
        }
    };

    // Ahora todos llevan su Span de porcentaje
    pintar('total-kcal', 'perc-kcal', t.kcal, LIMITES.kcal);
    pintar('total-prot', 'perc-prot', t.prot, LIMITES.prot, true);
    pintar('total-grasas', 'perc-grasas', t.grasas, LIMITES.grasas);
    pintar('total-gsat', 'perc-gsat', t.gsat, LIMITES.gsat);
    pintar('total-carbs', 'perc-carbs', t.carbs, LIMITES.carbs);
    pintar('total-sugar', 'perc-sugar', t.sugar, LIMITES.sugar);

    const elPrice = document.getElementById('total-price');
    elPrice.textContent = t.price.toFixed(2);
    if (t.price > LIMITES.precio) elPrice.classList.add('over-limit');
    else elPrice.classList.remove('over-limit');
}

function eliminar(id) {
    menuDiario = menuDiario.filter(i => i.id !== id);
    actualizar();
}

document.getElementById('btn-save-cloud').addEventListener('click', async () => {
    // Mostramos un feedback visual de "guardando..."
    await sobrescribirMenuEnFirebase(menuDiario);
    alert("Cambios guardados en la nube.");
});