import { useNavigate } from 'react-router-dom'
import { PageBanner } from '../components/PageBanner'
import { RealisationsCinema } from '../components/RealisationsCinema'

export function RealisationsPage({
  onSelectQuoteProject,
}: {
  onSelectQuoteProject: (title: string) => void
}) {
  const navigate = useNavigate()

  const handleQuote = (title: string) => {
    onSelectQuoteProject(title)
    navigate('/quote')
  }

  return (
    <>
      <PageBanner
        eyebrow="Portfolio · @jpt_tilingillawarra"
        title="Completed Works Across"
        accentTitle="Illawarra"
        description="Real residential bathroom renovations, graded screeds, large-format floor installations, and exterior landings delivered across Thirroul, Shellharbour, Primbee, Camden & the South Coast."
        image="/images/ig/project-2.jpg"
        imageAlt="Completed fluted glass bathroom by J P T Tiling Illawarra"
      />

      <RealisationsCinema onQuoteProject={handleQuote} />
    </>
  )
}
