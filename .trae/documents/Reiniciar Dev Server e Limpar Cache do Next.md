## Plano de Correção
- Encerrar servidor existente (se houver) e limpar cache `.next`.
- Reinstalar dependências para garantir integridade.
- Reiniciar o dev server em `http://localhost:3000/`.
- Se houver `ERR_CONNECTION_REFUSED`, iniciar em porta alternativa `3001`.
- Validar com navegação pelos principais caminhos (Home, Perfil, Carrinho, Checkout).

Após executar, envio o status e a URL de acesso.