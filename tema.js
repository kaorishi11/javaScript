function aplicarTema(tema) {
    if (tema === "escuro") {
        document.body.classList.add("escuro");
    } else {
        document.body.classList.remove("escuro");
    }
}

function claro() {
    aplicarTema("claro");
    localStorage.setItem("temaPreferido", "claro");
}
function escuro() {
    aplicarTema("escuro");
    localStorage.setItem("temaPreferido", "escuro");
}

window.addEventListener('storage', (event) => {
    if (event.key === 'temaPreferido') {
        const novoTema = event.newValue;
        
        if (novoTema) {
            aplicarTema(novoTema); 
            
            alert(`O tema foi alterado para ${novoTema.toUpperCase()} em outra aba!`);
            
            console.log(`Tema sincronizado automaticamente para ${novoTema}`);
        }
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const temaSalvo = localStorage.getItem("temaPreferido"); 
    aplicarTema(temaSalvo || "claro"); 
});