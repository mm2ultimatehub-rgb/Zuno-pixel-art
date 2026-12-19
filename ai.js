(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const MODEL_ID = 'prism-ml/bonsai-image-ternary-4B-mlx-2bit';
  let pipeline = null;
  let generatedBlob = null;
  let busy = false;

  const styles = {
    classic: 'classic retro video game pixel art sprite',
    rpg: 'JRPG 16-bit era character sprite, expressive silhouette, fantasy role-playing game art',
    cozy: 'cozy pastel pixel art, warm gentle lighting, charming indie game aesthetic',
    fantasy: 'fantasy RPG pixel art, magical atmosphere, detailed game asset',
    sci: 'cyberpunk science fiction pixel art, neon turquoise and violet lighting',
    cute: 'cute chibi pixel art mascot, appealing readable character design',
    icon: 'polished pixel art game inventory icon, centered isolated object, clean silhouette'
  };

  function status(message, error = false) {
    const el = $('aiStatus');
    el.textContent = message;
    el.classList.toggle('error', error);
  }

  function setBusy(value) {
    busy = value;
    $('aiGenerate').disabled = value;
    $('aiImport').disabled = value || !generatedBlob;
    $('aiGenerate').textContent = value ? 'AI çalışıyor…' : '✦ Görsel üret';
  }

  function open() {
    $('aiOverlay').classList.add('open');
    $('aiPrompt').focus();
  }
  function close() {
    if (!busy) $('aiOverlay').classList.remove('open');
  }

  $('aiOpen').addEventListener('click', open);
  $('aiClose').addEventListener('click', close);
  $('aiOverlay').addEventListener('click', e => {
    if (e.target === $('aiOverlay')) close();
  });

  $('aiGenerate').addEventListener('click', async () => {
    const idea = $('aiPrompt').value.trim();
    if (!idea) {
      status('Önce nasıl bir piksel görseli istediğini yaz.', true);
      $('aiPrompt').focus();
      return;
    }
    if (busy) return;
    setBusy(true);
    generatedBlob = null;
    $('aiImport').disabled = true;
    $('aiPreview').style.display = 'none';
    try {
      if (!('gpu' in navigator)) {
        throw new Error('Bu tarayıcı WebGPU desteklemiyor. Güncel Chrome kullanıp tekrar dene.');
      }
      if (!pipeline) {
        status('Yerel AI modeli kontrol ediliyor…');
        const { DiffusionPipeline, Generator } = await import('https://cdn.jsdelivr.net/npm/@huggingface/diffusers@0.0.1-preview.1/+esm');
        const support = await DiffusionPipeline.checkAvailability(MODEL_ID);
        if (!support.ok) throw new Error(support.reason || 'Bu cihaz modeli çalıştıramıyor.');
        status('Zuno AI modeli indiriliyor ve GPU belleğine hazırlanıyor. İlk kurulum yaklaşık 3,9 GB olabilir; bu aşama biraz sürebilir…');
        pipeline = await DiffusionPipeline.from_pretrained(MODEL_ID);
        window.__zunoDiffusers = { Generator };
      }
      status('AI çizimini oluşturuyor… Görsel cihazının GPU’sunda üretiliyor.');
      const { Generator } = window.__zunoDiffusers;
      const style = styles[$('aiStyle').value] || styles.classic;
      const prompt = [
        'Create a beautiful, production-quality game asset.',
        style + '.',
        'Subject: ' + idea + '.',
        'Strict pixel art: crisp square pixels, intentional pixel clusters, clean readable silhouette, limited harmonious palette, sharp edges, no anti-aliasing, no photorealism, no 3D render.',
        'Single centered subject, balanced composition, uncluttered simple background, no lettering, no watermark.'
      ].join(' ');
      const seed = crypto.getRandomValues(new Uint32Array(1))[0] & 0x7fffffff;
      const { images } = await pipeline({
        prompt,
        height: 512,
        width: 512,
        num_inference_steps: 4,
        generator: new Generator().manual_seed(seed)
      });
      if (!images || !images[0]) throw new Error('Model görsel döndürmedi.');
      generatedBlob = await images[0].toBlob();
      const url = URL.createObjectURL(generatedBlob);
      const preview = $('aiPreview');
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      preview.dataset.objectUrl = url;
      preview.src = url;
      preview.style.display = 'block';
      status('Görsel hazır. Aktar dediğinde seçtiğin çözünürlüğe küçültülüp paletine göre renklendirilecek ve yeni katman olarak eklenecek.');
      $('aiImport').disabled = false;
    } catch (err) {
      console.error('Zuno AI:', err);
      status('AI başlatılamadı: ' + (err && err.message ? err.message : String(err)), true);
    } finally {
      setBusy(false);
    }
  });

  $('aiImport').addEventListener('click', () => {
    if (!generatedBlob || busy) return;
    const size = Math.max(8, Math.min(256, Number($('aiResolution').value) || 32));
    window.dispatchEvent(new CustomEvent('zuno:ai-image', {
      detail: { blob: generatedBlob, prompt: $('aiPrompt').value.trim(), width: size, height: size }
    }));
    $('aiOverlay').classList.remove('open');
  });

  window.addEventListener('beforeunload', () => {
    if (pipeline && typeof pipeline.dispose === 'function') pipeline.dispose().catch(() => {});
  });
})();
