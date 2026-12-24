import { ProductPage } from '../../choose-your-team/product-page'
import { productMetadata } from '../../choose-your-team/shared'

export const metadata = productMetadata('fr')

export default function ChooseYourTeamFrench() {
  return <ProductPage locale="fr" />
}
