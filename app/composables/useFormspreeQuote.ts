import type { QuoteFormPayload, QuoteSubmitResult } from '#types/quote'
import { siteConfig } from '#data/siteConfig'

/**
 * Envoi des demandes de devis vers Formspree (implémentation complète — étape 4).
 * Endpoint : NUXT_PUBLIC_FORMSPREE_ENDPOINT
 */
export function useFormspreeQuote() {
  const config = useRuntimeConfig()
  const status = ref<QuoteSubmitResult['status']>('idle')
  const errorMessage = ref<string | undefined>()

  async function submitQuote(payload: QuoteFormPayload): Promise<QuoteSubmitResult> {
    // Honeypot : abandon silencieux si un bot a rempli le champ.
    if (payload.website) {
      status.value = 'success'
      return { status: 'success' }
    }

    const endpoint = config.public.formspreeEndpoint as string

    if (!endpoint) {
      status.value = 'error'
      errorMessage.value =
        'Envoi en ligne non configuré pour le moment. Utilisez le lien email de secours ci-dessous.'
      return { status: 'error', message: errorMessage.value }
    }

    status.value = 'loading'
    errorMessage.value = undefined

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Demande de devis — ${siteConfig.brand.name}`,
          family: payload.family,
          equipment: payload.equipment.join(', '),
          duration: payload.duration,
          startDate: payload.startDate,
          endDate: payload.endDate,
          estimatedMileage: payload.estimatedMileage,
          company: payload.company,
          contactName: payload.contactName,
          phone: payload.phone,
          email: payload.email,
          message: payload.message ?? '',
        }),
      })

      if (!response.ok) {
        throw new Error(`Formspree error ${response.status}`)
      }

      status.value = 'success'
      return { status: 'success' }
    }
    catch {
      status.value = 'error'
      errorMessage.value = 'Envoi impossible. Réessayez ou utilisez le mailto de secours.'
      return { status: 'error', message: errorMessage.value }
    }
  }

  function buildMailtoFallback(payload: QuoteFormPayload): string {
    const familyLabels: Record<string, string> = {
      tracteurs: 'Tracteur routier',
      porteurs: 'Porteur',
      'semi-remorques': 'Semi-remorque',
    }
    const durationLabels: Record<string, string> = {
      courte: 'Courte durée',
      moyenne: 'Moyenne durée',
      longue: 'Longue durée',
    }
    const subject = encodeURIComponent(`Demande de devis — ${siteConfig.brand.name}`)
    const body = encodeURIComponent(
      [
        `Entreprise : ${payload.company}`,
        `Téléphone : ${payload.phone}`,
        `Type de véhicule : ${familyLabels[payload.family] || 'Je ne sais pas encore'}`,
        `Durée : ${durationLabels[payload.duration] || payload.duration}`,
        `Kilométrage estimé : ${payload.estimatedMileage}`,
      ].join('\n'),
    )
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`
  }

  return {
    status,
    errorMessage,
    submitQuote,
    buildMailtoFallback,
  }
}
