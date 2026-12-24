import { renderSocialImage } from '../social-image'

export { contentType, size } from '../social-image'
export const alt = 'Choose Your Team: random teams, free on iPhone and Android'

export default function OpenGraphImage() {
  return renderSocialImage('en')
}
