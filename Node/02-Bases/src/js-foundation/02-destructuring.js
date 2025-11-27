export const Procesos = {
  saludar() {
    const { SHELL , HOMEBREW_PREFIX } = process.env;
    console.table({ SHELL, HOMEBREW_PREFIX });
  },

  heroes(){
    const charectheres = ['batman','superman','flash','hulk']
    console.log(charectheres);
    
  }
};

