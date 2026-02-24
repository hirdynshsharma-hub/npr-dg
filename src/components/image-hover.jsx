import { useEffect } from 'react'

const ImageHover = () => {
  useEffect(() => {
    const titles = document.querySelectorAll('.title[img-title]')
    const images = document.querySelectorAll('.images img')
    const canvasAfter = document.querySelector('#canvas-elem')

    const hideAllImages = () => {
      images.forEach(img => img.style.opacity = '0')
    }

    const showBackgroundImage = () => {
      if (canvasAfter) {
        canvasAfter.style.setProperty('--bg-opacity', '1')
      }
    }

    const hideBackgroundImage = () => {
      if (canvasAfter) {
        canvasAfter.style.setProperty('--bg-opacity', '0')
      }
    }

    titles.forEach(title => {
      const imgTitle = title.getAttribute('img-title')
      const correspondingImage = document.querySelector(`#${imgTitle}`)

      title.addEventListener('mouseenter', () => {
        console.log('Hovering over:', imgTitle)
        hideAllImages()
        hideBackgroundImage()
        if (correspondingImage) {
          correspondingImage.style.opacity = '1'
        }
      })

      title.addEventListener('mouseleave', () => {
        console.log('Left:', imgTitle)
        hideAllImages()
        showBackgroundImage()
      })
    })

    // Cleanup
    return () => {
      titles.forEach(title => {
        title.removeEventListener('mouseenter', () => {})
        title.removeEventListener('mouseleave', () => {})
      })
    }
  }, [])

  return null
}

export default ImageHover