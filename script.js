
// ==========================================
// MANUAL DE MEDIDAS JIM
// Navegación y visualización de información
// ==========================================

const machineGrid = document.getElementById("machineGrid");
const categoryGrid = document.getElementById("categoryGrid");

// ==========================================
// 1. MOSTRAR TODAS LAS MÁQUINAS
// ==========================================

function mostrarMaquinas() {
    categoryGrid.style.display = "grid";
    machineGrid.innerHTML = "";

    maquinas.forEach((maquina, index) => {
        machineGrid.innerHTML += `
            <div class="machine-card" onclick="mostrarModelos(${index})">
                <div class="machine-icon">⚙️</div>
                <h3>${maquina.nombre}</h3>
                <p>${maquina.descripcion || "Ver modelos disponibles"}</p>
                <span>Ver modelos →</span>
            </div>
        `;
    });
}

// ==========================================
// 2. MOSTRAR MODELOS DE UNA MÁQUINA
// ==========================================

function mostrarModelos(maquinaIndex) {
    const maquina = maquinas[maquinaIndex];

    categoryGrid.style.display = "none";

    machineGrid.innerHTML = `
        <div class="catalog-header">
            <button class="back-button" onclick="mostrarMaquinas()">
                ← Volver a máquinas
            </button>
            <h2>${maquina.nombre}</h2>
            <p>Selecciona el modelo que deseas consultar.</p>
        </div>

        <div class="model-grid">
            ${maquina.modelos.map((modelo, modeloIndex) => `
                <div class="machine-card"
                     onclick="mostrarCategorias(${maquinaIndex}, ${modeloIndex})">
                    <div class="machine-icon">🔧</div>
                    <h3>${modelo}</h3>
                    <span>Ver categorías →</span>
                </div>
            `).join("")}
        </div>
    `;
}

// ==========================================
// 3. MOSTRAR CATEGORÍAS
// ==========================================

function mostrarCategorias(maquinaIndex, modeloIndex) {
    const maquina = maquinas[maquinaIndex];
    const modelo = maquina.modelos[modeloIndex];

    machineGrid.innerHTML = `
        <div class="catalog-header">
            <button class="back-button"
                    onclick="mostrarModelos(${maquinaIndex})">
                ← Volver a modelos
            </button>
            <h2>${maquina.nombre} - ${modelo}</h2>
            <p>Selecciona una categoría.</p>
        </div>

        <div class="model-grid">
            ${categorias.map((categoria, categoriaIndex) => `
                <div class="machine-card"
                     onclick="mostrarRegistros(${maquinaIndex}, ${modeloIndex}, ${categoriaIndex})">
                    <div class="machine-icon">📐</div>
                    <h3>${categoria[0]}</h3>
                    <p>${categoria[1]}</p>
                    <span>Consultar →</span>
                </div>
            `).join("")}
        </div>
    `;
}

// ==========================================
// 4. MOSTRAR TABLA DE MEDIDAS
// ==========================================

function mostrarRegistros(maquinaIndex, modeloIndex, categoriaIndex) {
    const maquina = maquinas[maquinaIndex];
    const modelo = maquina.modelos[modeloIndex];
    const categoria = categorias[categoriaIndex];

    const registrosFiltrados = registros
        .map((registro, index) => ({ ...registro, indiceOriginal: index }))
        .filter(registro =>
            registro.maquina === maquina.nombre &&
            registro.modelo === modelo &&
            registro.categoria === categoria[1]
        );

    window.registrosActuales = registrosFiltrados;

    machineGrid.innerHTML = `
        <div class="catalog-header">
            <button class="back-button"
                    onclick="mostrarCategorias(${maquinaIndex}, ${modeloIndex})">
                ← Volver a categorías
            </button>

            <h2>${categoria[0]}</h2>
            <p>${maquina.nombre} - ${modelo}</p>
        </div>

        <div class="records-area">
            <input
                type="text"
                id="buscadorMedidas"
                class="search-input"
                placeholder="Buscar por código, pieza o medida..."
                oninput="filtrarRegistros()"
            >

            <div id="tablaMedidas"></div>
        </div>
    `;

    dibujarTabla(registrosFiltrados);
}

// ==========================================
// 5. DIBUJAR TABLA
// ==========================================

function dibujarTabla(lista) {
    const tablaMedidas = document.getElementById("tablaMedidas");

    if (!tablaMedidas) return;

    if (lista.length === 0) {
        tablaMedidas.innerHTML = `
            <div class="empty-state">
                <h3>No hay medidas registradas</h3>
                <p>Cuando agregues información en datos.js, aparecerá aquí.</p>
            </div>
        `;
        return;
    }

    tablaMedidas.innerHTML = `
        <div class="table-container">
            <table class="technical-table">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Pieza</th>
                        <th>Medida</th>
                        <th>Unidad</th>
                        <th>Detalles</th>
                    </tr>
                </thead>

                <tbody>
                    ${lista.map(registro => `
                        <tr>
                            <td>${registro.codigo || "-"}</td>
                            <td>${registro.pieza || "-"}</td>
                            <td>${registro.medida || "-"}</td>
                            <td>${registro.unidad || "cm"}</td>
                            <td>
                                <button
                                    class="detail-button"
                                    onclick="mostrarFicha(${registro.indiceOriginal})">
                                    Ver ficha
                                </button>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

// ==========================================
// 6. BUSCADOR DE MEDIDAS
// ==========================================

function filtrarRegistros() {
    const buscador = document.getElementById("buscadorMedidas");

    if (!buscador) return;

    const texto = buscador.value.toLowerCase();

    const filtrados = window.registrosActuales.filter(registro => {
        return (
            String(registro.codigo || "").toLowerCase().includes(texto) ||
            String(registro.pieza || "").toLowerCase().includes(texto) ||
            String(registro.medida || "").toLowerCase().includes(texto)
        );
    });

    dibujarTabla(filtrados);
}

// ==========================================
// 7. MOSTRAR FICHA DE UNA PIEZA
// ==========================================


function mostrarFicha(index) {
    const registro = registros[index];

    if (!registro) return;

    window.volverFicha = () => {
        const maquinaIndex = maquinas.findIndex(
            maquina => maquina.nombre === registro.maquina
        );

        if (maquinaIndex === -1) {
            mostrarMaquinas();
            return;
        }

        const modeloIndex = maquinas[maquinaIndex].modelos.indexOf(
            registro.modelo
        );

        const categoriaIndex = categorias.findIndex(
            categoria => categoria[1] === registro.categoria
        );

        if (modeloIndex === -1 || categoriaIndex === -1) {
            mostrarMaquinas();
            return;
        }

        mostrarRegistros(maquinaIndex, modeloIndex, categoriaIndex);
    };

    const procedimientoHTML = registro.procedimiento?.length
        ? registro.procedimiento.map(paso => `
            <div class="procedure-step">
                <div class="step-number">${paso.paso}</div>
                <div>
                    <h4>${paso.titulo}</h4>
                    <p>${paso.detalle}</p>
                </div>
            </div>
        `).join("")
        : "<p>No hay procedimiento registrado.</p>";

    const piezasAdicionalesHTML = registro.piezasAdicionales?.length
        ? registro.piezasAdicionales.map(pieza => `
            <div class="procedure-step">
                <div>
                    <h4>${pieza.nombre}</h4>
                    <p>Medida: ${pieza.medida} cm</p>
                    <p>Cantidad: ${pieza.cantidad}</p>
                </div>
            </div>
        `).join("")
        : "<p>No hay piezas adicionales.</p>";

    machineGrid.innerHTML = `
        <div class="catalog-header">
            <button class="back-button" onclick="volverFicha()">
                ← Volver a medidas
            </button>

            <h2>${registro.pieza || "Ficha técnica"}</h2>
            <p>${registro.maquina} - ${registro.modelo}</p>
        </div>

        <div class="detail-card">

            <h3>Información de la pieza</h3>

            <p><strong>Código:</strong> ${registro.codigo || "-"}</p>
            <p><strong>Plancha original:</strong> ${registro.planchaOriginal || "-"}</p>
            <p><strong>Medida principal:</strong> ${registro.medida || "-"}</p>
            <p><strong>Cantidad:</strong> ${registro.cantidad || "-"}</p>
            <p><strong>Unidad:</strong> ${registro.unidad || "cm"}</p>

            <div class="detail-description">
                <h3>Procedimiento de corte</h3>
                ${procedimientoHTML}
            </div>

            <div class="detail-description">
                <h3>Piezas obtenidas del sobrante</h3>
                ${piezasAdicionalesHTML}
            </div>

            <div class="detail-description">
                <h3>Descripción</h3>
                <p>${registro.descripcion || "Sin descripción registrada."}</p>
            </div>

            <div class="image-gallery">
                <div>
                    <h3>Fotografía</h3>
                    ${
                        registro.imagen
                            ? `<img src="${registro.imagen}" alt="Fotografía de ${registro.pieza}">`
                            : `<p>Fotografía pendiente de agregar.</p>`
                    }
                </div>

                <div>
                    <h3>Plano o dibujo técnico</h3>
                    ${
                        registro.plano
                            ? `<img src="${registro.plano}" alt="Plano de ${registro.pieza}">`
                            : `<p>Plano pendiente de agregar.</p>`
                    }
                </div>
            </div>

        </div>
    `;
}

// ==========================================
// 8. INICIAR EL MANUAL
// ==========================================

mostrarMaquinas();
