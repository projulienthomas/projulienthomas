import { ProductPage } from '../../../choose-your-team/product-page'
import { productMetadata } from '../../../choose-your-team/shared'

export const metadata = productMetadata('en')

export default function ChooseYourTeamEnglish() {
  return <ProductPage locale="en" />
}
