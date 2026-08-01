function showResult(choice) {
        const result = document.getElementById('result');
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');

        if (choice === 'safe') {
          result.textContent = 'That would be a risky move. Urgent links are often the first thing to question.';
          result.className = 'result-box warning';
        } else if (choice === 'unsafe') {
          result.textContent = 'That is the stronger choice. Reporting it and checking the official app is a smart habit.';
          result.className = 'result-box success';
        } else {
          result.textContent = 'Good instinct. Asking someone you trust is a safe way to handle it.';
          result.className = 'result-box success';
        }

        progressBar.style.width = '70%';
        progressText.textContent = 'Progress: 70% complete';
      }

      function animateCounter() {
        const target = 4283157;
        const duration = 1800;
        const start = performance.now();
        const element = document.getElementById('attackCount');

        if (!element) return;

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(target * eased);
          element.textContent = value.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
      }

      window.addEventListener('load', animateCounter);