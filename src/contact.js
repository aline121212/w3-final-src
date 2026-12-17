import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  emailjs.init({ publicKey: "jLlOcnDNyV0WnU402" })

  const SERVICE_ID = "service_pfjwp2m"
  const TEMPLATE_ID = "template_m2rmgvv"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault()
    bouton.disabled = true

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
      })
      .catch(() => {
        retour.className = "alert alert-error"
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}