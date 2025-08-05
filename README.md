# Birthday Post Maker - Sasindu.tech

A web-based tool for creating personalized birthday posts by combining user photos with custom templates.

## Features

- **Image Upload**: Users can upload their photos via drag-and-drop or file selection
- **Template Selection**: Multiple birthday templates to choose from
- **Interactive Positioning**: Users can drag, zoom, and precisely position their photos
- **Real-time Preview**: Live preview of the final result
- **High-Quality Download**: Downloads high-resolution PNG files

## Files Structure

```
├── index.html              # Main landing page
├── birthday-maker.html     # Birthday post maker application
├── styles.css             # All CSS styles
├── birthday-maker.js      # JavaScript functionality
├── templates/             # Directory for template PNG files
│   ├── template1.png
│   ├── template2.png
│   └── template3.png
└── README.md             # This file
```

## How to Use

1. **Upload Your Photo**: Click the upload area or drag and drop your image
2. **Choose a Template**: Select from available birthday templates
3. **Position Your Photo**: 
   - Drag your photo around the canvas
   - Use zoom controls or mouse wheel to resize
   - Fine-tune with position sliders
4. **Download**: Click the download button to save your creation

## Adding Custom Templates

To add your own birthday templates:

1. Create PNG files with transparent areas where user photos should appear
2. Name them `template1.png`, `template2.png`, etc.
3. Place them in the `templates/` directory
4. Update the HTML in `birthday-maker.html` to include new template options

### Template Requirements

- **Format**: PNG with transparency
- **Size**: Recommended 600x600 pixels or larger
- **Design**: Include decorative elements, text, frames
- **Transparent Area**: Where user photos will be placed (typically circular or rectangular cutouts)

## Customization

### Colors and Styling
Edit `styles.css` to change:
- Color scheme (currently purple/blue gradient)
- Fonts and typography
- Layout and spacing
- Button styles

### Functionality
Edit `birthday-maker.js` to modify:
- Canvas size and resolution
- Image positioning behavior
- Download quality and format
- User interaction features

### Templates
Create your own template designs with:
- Birthday themes and decorations
- Different frame shapes (circular, square, heart-shaped)
- Text overlays ("Happy Birthday", names, ages)
- Festive elements (balloons, confetti, cakes)

## Deployment

To deploy to your GitHub Pages site (sasindu.tech):

1. Upload all files to your GitHub repository
2. Ensure GitHub Pages is enabled
3. Your custom domain (sasindu.tech) should point to the repository
4. The birthday maker will be accessible at `sasindu.tech/birthday-maker.html`

## Technical Features

- **Responsive Design**: Works on desktop and mobile devices
- **Canvas API**: Uses HTML5 Canvas for image manipulation
- **File API**: Handles drag-and-drop and file uploads
- **Cross-browser Compatible**: Works in all modern browsers

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Tips for Best Results

1. **Photo Quality**: Use high-resolution photos for better results
2. **Template Design**: Ensure good contrast between template and photo areas
3. **File Size**: Keep template files under 1MB for faster loading
4. **Mobile**: Test on mobile devices for responsive experience

## Future Enhancements

Potential features to add:
- Text overlay options
- Multiple photo support
- Social media sharing
- More template categories
- Batch processing
- Photo filters and effects

---

© 2025 Sasindu.tech - Birthday Post Maker
