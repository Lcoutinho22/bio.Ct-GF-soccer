function toggleTheme() {
            const body = document.body;
            body.classList.toggle('light-theme');
            const icon = document.querySelector('.theme-toggle i');
            if(body.classList.contains('light-theme')){ 
                icon.classList.replace('fa-sun', 'fa-moon'); 
                localStorage.setItem('theme', 'light'); 
            } else { 
                icon.classList.replace('fa-moon', 'fa-sun'); 
                localStorage.setItem('theme', 'dark'); 
            }
        }
        if(localStorage.getItem('theme') === 'light') { 
            document.body.classList.add('light-theme'); 
            document.querySelector('.theme-toggle i').classList.replace('fa-sun', 'fa-moon'); 
        }

        function enviarAvaliacao() {
            const nome = document.getElementById('runnerName').value;
            const objetivo = document.getElementById('goalSelect').value;
            const pace = document.getElementById('paceInput').value;
            const dias = document.getElementById('daysInput').value;
            const historico = document.getElementById('historyInput').value;

            if(!nome || !objetivo) { alert("Por favor, preencha nome e objetivo."); return; }

            const mensagem = `Olá Coach! Quero fazer uma avaliação de corrida na G.F Soccer.%0A%0A*Atleta:* ${nome}%0A*Objetivo:* ${objetivo}%0A*Pace Atual:* ${pace}%0A*Disponibilidade:* ${dias}%0A*Histórico:* ${historico}%0A%0AAguardo a proposta!`;
            
            window.open(`https://wa.me/5532999688766?text=${mensagem}`, '_blank');
        }