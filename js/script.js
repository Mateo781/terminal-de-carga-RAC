// ── Image Preview ──────────────────────────────────────────
  const imgInput   = document.getElementById('imgInput');
  const previewImg = document.getElementById('previewImg');
  const uploadZone = document.getElementById('uploadZone');

  imgInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      previewImg.src = e.target.result;
      uploadZone.classList.add('has-image');
    };
    reader.readAsDataURL(file);
  });

  // ── Real-time validation helpers ───────────────────────────
  function showError(fieldId, show) {
    const el = document.getElementById(fieldId);
    if (show) el.classList.add('show-hint');
    else el.classList.remove('show-hint');
  }

  function markInput(inputEl, valid) {
    inputEl.classList.remove('valid', 'invalid');
    if (valid !== null) inputEl.classList.add(valid ? 'valid' : 'invalid');
  }

  const nombreInput = document.getElementById('nombre');
  nombreInput.addEventListener('input', () => {
    const ok = nombreInput.value.trim().length >= 3;
    markInput(nombreInput, nombreInput.value.length > 0 ? ok : null);
    showError('fieldNombre', nombreInput.value.length > 0 && !ok);
  });

  const fechaInput = document.getElementById('fecha');
  fechaInput.addEventListener('input', () => {
    const ok = !!fechaInput.value;
    markInput(fechaInput, ok ? true : null);
    showError('fieldFecha', false);
  });

  const tipoSelect = document.getElementById('tipo');
  tipoSelect.addEventListener('change', () => {
    showError('fieldTipo', false);
  });

  // ── Toast helpers ──────────────────────────────────────────
  function toast(msg, color) {
    Toastify({
      text: msg,
      duration: 3000,
      gravity: 'top',
      position: 'right',
      style: { background: color, borderRadius: '10px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px' }
    }).showToast();
  }

  // ── Submit ─────────────────────────────────────────────────
  document.getElementById('btnEnviar').addEventListener('click', function () {
    let valid = true;

    // Imagen
    if (!imgInput.files[0]) {
      toast('⚠ Adjuntá una imagen del residuo.', '#8B4513');
      valid = false;
    }

    // Nombre
    const nombre = nombreInput.value.trim();
    if (nombre.length < 3) {
      showError('fieldNombre', true);
      markInput(nombreInput, false);
      valid = false;
    }

    // Fecha
    if (!fechaInput.value) {
      showError('fieldFecha', true);
      markInput(fechaInput, false);
      valid = false;
    }

    // Tipo
    if (!tipoSelect.value) {
      showError('fieldTipo', true);
      valid = false;
    }

    if (!valid) {
      toast('Completá todos los campos antes de enviar.', '#5a3a3a');
      return;
    }

    // Armar payload JSON
    const payload = {
      nombre_residuo: nombre,
      fecha: fechaInput.value,
      tipo_residuo: tipoSelect.value,
      imagen: imgInput.files[0].name,
      timestamp: new Date().toISOString()
    };

    console.log('RAC — payload:', JSON.stringify(payload, null, 2));

    toast('✓ Muestra registrada correctamente.', '#2d4a2d');

    // Reset
    setTimeout(() => {
      nombreInput.value = '';
      fechaInput.value  = '';
      tipoSelect.value  = '';
      imgInput.value    = '';
      previewImg.src    = '';
      uploadZone.classList.remove('has-image');
      [nombreInput, fechaInput].forEach(el => el.classList.remove('valid', 'invalid'));
      ['fieldNombre','fieldFecha','fieldTipo'].forEach(id => showError(id, false));
    }, 800);
  });