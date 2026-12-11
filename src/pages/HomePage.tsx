import { HeroCinema } from '../components/HeroCinema'
import { PinnedDisciplines } from '../components/PinnedDisciplines'
import { CamdenProofSection } from '../components/CamdenProofSection'
import { RealisationsCinema } from '../components/RealisationsCinema'
import { IllawarraCorridor } from '../components/IllawarraCorridor'
import { QuoteSection } from '../components/QuoteSection'

export function HomePage({
  quoteReference,
  onQuoteProject,
}: {
  quoteReference: string | null
  onQuoteProject: (projectTitle: string) => void
}) {
  return (
    <>
      <HeroCinema />
      <PinnedDisciplines />
      <CamdenProofSection />
      <RealisationsCinema onQuoteProject={onQuoteProject} />
      <IllawarraCorridor />
      <QuoteSection preselectedNote={quoteReference} />
    </>
  )
}
