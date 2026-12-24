import { renderSocialImage } from './social-image'

export { contentType, size } from './social-image'
export const alt =
  'Choose Your Team : des équipes au hasard, gratuitement sur iPhone et Android'

export default function OpenGraphImage() {
  return renderSocialImage('fr')
}
