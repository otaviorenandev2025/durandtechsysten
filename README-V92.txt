V9.2 - Visual Marketplace
1. Preserve V9.1. Confirme que v9_products existe; se não existir, execute migracao-v9.sql antes.
2. Execute migracao-v92.sql no SQL Editor do mesmo Supabase.
3. Bucket durand-product-images é público para imagens promocionais; durand-installers permanece privado. Não envie dados pessoais em prints.
4. py -3.12 -m http.server 8000
5. Entre como admin, Marketplace, selecione PNG/JPEG/WebP até 5 MB, cadastre ou substitua print. Confira página inicial e remoção.
6. Teste com cliente e sem login; upload deve ser negado a não administradores.
