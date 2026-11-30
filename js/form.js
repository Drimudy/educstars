document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registration-form');
  if(!form) return;
  const steps = Array.from(document.querySelectorAll('.form-step'));
  const progressSteps = Array.from(document.querySelectorAll('.progress-step'));
  const nextBtns = document.querySelectorAll('.btn-next');
  const prevBtns = document.querySelectorAll('.btn-prev');
  
  let currentStep = 0;

  // Initialize form
  updateFormSteps();

  // Next buttons
  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep++;
        updateFormSteps();
        if (currentStep === 5) { // Step 6 (index 5) is Récapitulatif
          generateSummary();
        }
      }
    });
  });

  // Previous buttons
  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentStep--;
      updateFormSteps();
    });
  });

  function updateFormSteps() {
    steps.forEach((step, index) => {
      if(index === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    progressSteps.forEach((step, index) => {
      if (index < currentStep) {
        step.classList.add('completed');
        step.classList.remove('active');
      } else if (index === currentStep) {
        step.classList.add('active');
        step.classList.remove('completed');
      } else {
        step.classList.remove('active', 'completed');
      }
    });
    
    // Scroll to top of form smoothly
    const formContainer = document.querySelector('.registration-box');
    if (formContainer) {
       const y = formContainer.getBoundingClientRect().top + window.scrollY - 100;
       window.scrollTo({top: y, behavior: 'smooth'});
    }
  }

  function validateStep(stepIndex) {
    const currentStepEl = steps[stepIndex];
    const requiredInputs = currentStepEl.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    // Reset old errors
    currentStepEl.querySelectorAll('.error-message').forEach(el => el.remove());
    requiredInputs.forEach(input => input.classList.remove('input-error'));

    requiredInputs.forEach(input => {
      if (!input.value.trim() || (input.type === 'checkbox' && !input.checked) || (input.type === 'radio' && !document.querySelector(`input[name="${input.name}"]:checked`))) {
        isValid = false;
        input.classList.add('input-error');
        
        // Don't add multiple error messages if already there
        if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
            const error = document.createElement('span');
            error.className = 'error-message';
            error.style.color = 'var(--color-secondary)';
            error.style.fontSize = '0.85rem';
            error.style.marginTop = '0.25rem';
            error.style.display = 'block';
            error.innerText = 'Ce champ est requis.';
            
            // Handle radio/checkbox groups
            if(input.type === 'radio' || input.type === 'checkbox') {
                const groupContainer = input.closest('.checkbox-group') || input.parentElement;
                groupContainer.appendChild(error);
            } else {
                input.parentNode.insertBefore(error, input.nextSibling);
            }
        }
      }
    });

    return isValid;
  }

  function generateSummary() {
    const summaryContainer = document.getElementById('summary-content');
    summaryContainer.innerHTML = ''; // Clear previous

    const sections = [
      { title: 'Identification de l\'établissement', stepIndex: 0 },
      { title: 'Informations sur le responsable', stepIndex: 1 },
      { title: 'Participation à EDUC STARS', stepIndex: 2 }
    ];

    sections.forEach(section => {
      const stepEl = steps[section.stepIndex];
      const inputs = stepEl.querySelectorAll('input, select, textarea');
      
      let sectionHtml = `<h4 style="color: var(--color-primary); margin-bottom: 0.5rem; margin-top: 1rem;">${section.title}</h4><ul class="summary-list" style="list-style: none; padding: 0; margin-bottom: 1rem;">`;
      
      inputs.forEach(input => {
        if (input.type === 'file' || input.type === 'button' || input.type === 'submit') return;
        
        let labelText = input.name;
        const label = input.closest('.form-group')?.querySelector('label');
        if (label) {
            // Clone label and remove span.required if exists to get clean text
            const clone = label.cloneNode(true);
            const req = clone.querySelector('.required-asterisk');
            if(req) req.remove();
            labelText = clone.innerText.trim();
        }

        let value = input.value;
        
        if (input.type === 'checkbox') {
             if(input.checked) {
                 value = 'Oui';
             } else {
                 return; // Skip unchecked checkboxes in summary
             }
        }
        
        if (input.type === 'radio') {
            if(!input.checked) return;
            value = input.parentElement.innerText.trim();
        }

        if (value.trim() !== '') {
          sectionHtml += `<li style="margin-bottom: 0.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong style="color: var(--text-white); display: inline-block; min-width: 200px;">${labelText} :</strong> <span style="color: var(--text-muted);">${value}</span></li>`;
        }
      });
      
      sectionHtml += '</ul>';
      summaryContainer.innerHTML += sectionHtml;
    });
  }

  // Form submission
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validateStep(currentStep)) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.innerHTML = '<span class="spinner"></span> Enregistrement en direct...';
      submitBtn.disabled = true;

      // Récupération des données du formulaire
      const formData = new FormData(form);
      const collegeName = (formData.get("Nom de l'établissement") || formData.get("Nom usuel") || "Nouveau Collège").trim();
      const commune = (formData.get("Commune") || "Cotonou").trim();
      const departement = (formData.get("Département") || "Littoral").trim();
      const type = formData.get("Type d'établissement") || "Collège";
      const responsable = (formData.get("Nom du responsable") || "").trim();
      const phone = (formData.get("Téléphone responsable") || "").trim();
      const email = (formData.get("Email responsable") || "").trim();
      const participants = parseInt(formData.get("Nombre estimé participants"), 10) || 30;

      const disciplines = [];
      if (form.querySelector('input[name="Discipline Football"]:checked')) disciplines.push("Football");
      if (form.querySelector('input[name="Discipline Gaming"]:checked')) disciplines.push("Gaming");
      if (form.querySelector('input[name="Discipline Danse"]:checked')) disciplines.push("Danse");

      const collegePayload = {
        name: collegeName,
        city: commune,
        department: departement,
        type: type,
        responsible: responsable,
        phone: phone,
        email: email,
        disciplines: disciplines.length ? disciplines : ["Football", "Gaming", "Danse"],
        participantsCount: participants,
        points: 500,
        status: "approved",
        logo: "🏫"
      };

      // Enregistrement via le service temps réel
      if (window.educstarsRealtime) {
        try {
          await window.educstarsRealtime.registerCollege(collegePayload);
        } catch (err) {
          console.warn("Enregistrement temps réel fallback:", err);
        }
      }

      setTimeout(() => {
        form.style.display = 'none';
        const progressContainer = document.querySelector('.form-progress');
        if (progressContainer) progressContainer.style.display = 'none';
        
        const successMsg = document.getElementById('success-message');
        if (successMsg) {
          successMsg.style.display = 'block';
          const nameSpan = successMsg.querySelector('.success-college-name');
          if (nameSpan) nameSpan.textContent = collegeName;
        }
      }, 900);
    });
  }
});
