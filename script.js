// 📱 Menu hambúrguer para celular
const menuToggle = document.getElementById('menu-toggle');
const menu = document.querySelector('.menu');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// 📝 Validação do Formulário
const form = document.getElementById('form-voluntario');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    // Verifica campos obrigatórios
    form.querySelectorAll('.form-group').forEach(group => {
      const input = group.querySelector('input');
      if (input && input.hasAttribute('required')) {
        if (!input.value.trim()) {
          group.classList.add('invalido');
          valido = false;
        } else {
          group.classList.remove('invalido');
        }
      }
    });

    // Se tudo estiver preenchido corretamente
    if (valido) {
      alert('✅ Cadastro enviado com sucesso!');
      form.reset();
    }
  });
}
