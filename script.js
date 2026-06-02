const unidade = document.querySelectorAll('.selecao img')
const selecao = document.querySelector('.selecao')
const infoUnidade = document.querySelectorAll('.unidade');
const metodos = document.querySelectorAll('.metodo');
const lista = document.querySelector('.unidade ul');
const links = document.querySelectorAll('.links');

//ATIVAR UNIDADE
if(unidade.length && infoUnidade.length){
  infoUnidade[0].classList.add('ativo')
  unidade[0].classList.add('ativo')

  function activeTab(index) {
      infoUnidade.forEach((section) => {
        section.classList.remove('ativo');
      });

      unidade.forEach((section) => {
        section.classList.remove('ativo');
      });
      infoUnidade[index].classList.add('ativo');
      unidade[index].classList.add('ativo');
    }
  
    unidade.forEach((itemMenu, index) => {
      itemMenu.addEventListener('click', () => {
        activeTab(index);
      });
    });
}