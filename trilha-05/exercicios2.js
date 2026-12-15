const maquinas = [ 
    { id: 101, nome: "Torno CNC", setor: "Usinagem", operacional: true }, 
    { id: 102, nome: "Prensa Hidráulica", setor: "Estamparia", operacional: true }, 
    { id: 103, nome: "Fresadora", setor: "Usinagem", operacional: false }, 
    { id: 104, nome: "Torno Mecânico", setor: "Manutenção", operacional: true } 
];
    let operacionais = 0; 

    for (let i = 0; i < maquinas.length; i++) {
        if (maquinas[i].operacional === true) { operacionais++; 

    }
} 
console.log("--- RELATÓRIO DE MÁQUINAS ---"); 
console.log(`Total de máquinas operacionais: ${operacionais}`);