(() => {
    // O arquivo fica em js/ e as páginas do HOM ficam na pasta acima.
    const raiz = new URL('../', document.currentScript.src);
    const endereco = caminho => new URL(caminho, raiz).href;
    const manifesto = {
        id: raiz.href,
        name: 'HOM | Gestão e Manutenção',
        short_name: 'HOM',
        description: 'Gestão de manutenção, inspeções e segurança de instalações.',
        lang: 'pt-BR',
        start_url: endereco('login.html'),
        scope: raiz.href,
        display: 'standalone',
        background_color: '#f3f6f4',
        theme_color: '#007c4c',
        icons: [
            { src: endereco('imagens/pwa/hom-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: endereco('imagens/pwa/hom-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: endereco('imagens/pwa/hom-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
    };
    const blob = new Blob([JSON.stringify(manifesto)], { type: 'application/manifest+json' });
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = URL.createObjectURL(blob);
    document.head.appendChild(link);
})();
