class BirthdayPostMaker {
    constructor() {
        this.canvas = document.getElementById('editorCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.userImage = null;
        this.templateImage = null;
        this.selectedTemplate = 'Blue Simple Happy Birthday Instagram Post (3).png';
        this.imagePosition = { x: 0, y: 0 };
        this.imageScale = 1;
        this.isDragging = false;
        this.lastMousePos = { x: 0, y: 0 };
        
        this.initializeEventListeners();
        this.loadDefaultTemplate();
    }

    initializeEventListeners() {
        // File upload
        const imageInput = document.getElementById('imageInput');
        const uploadArea = document.getElementById('uploadArea');

        uploadArea.addEventListener('click', () => imageInput.click());
        imageInput.addEventListener('change', (e) => this.handleImageUpload(e));

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            this.handleImageUpload(e);
        });

        // Template selection
        document.querySelectorAll('.template-item').forEach(item => {
            item.addEventListener('click', () => this.selectTemplate(item));
        });

        // Canvas interactions
        this.canvas.addEventListener('mousedown', (e) => this.startDragging(e));
        this.canvas.addEventListener('mousemove', (e) => this.drag(e));
        this.canvas.addEventListener('mouseup', () => this.stopDragging());
        this.canvas.addEventListener('wheel', (e) => this.handleZoom(e));

        // Control sliders
        document.getElementById('xPosition').addEventListener('input', (e) => {
            this.imagePosition.x = parseInt(e.target.value);
            document.getElementById('xValue').textContent = e.target.value;
            this.redraw();
        });

        document.getElementById('yPosition').addEventListener('input', (e) => {
            this.imagePosition.y = parseInt(e.target.value);
            document.getElementById('yValue').textContent = e.target.value;
            this.redraw();
        });

        document.getElementById('scaleSlider').addEventListener('input', (e) => {
            this.imageScale = parseFloat(e.target.value);
            document.getElementById('scaleValue').textContent = e.target.value;
            this.redraw();
        });

        // Control buttons
        document.getElementById('zoomIn').addEventListener('click', () => {
            this.imageScale = Math.min(3, this.imageScale + 0.1);
            this.updateScaleSlider();
            this.redraw();
        });

        document.getElementById('zoomOut').addEventListener('click', () => {
            this.imageScale = Math.max(0.1, this.imageScale - 0.1);
            this.updateScaleSlider();
            this.redraw();
        });

        document.getElementById('resetPosition').addEventListener('click', () => {
            this.imagePosition = { x: 0, y: 0 };
            this.imageScale = 1;
            this.updateControls();
            this.redraw();
        });

        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => {
            console.log('Download button clicked');
            console.log('User image:', this.userImage);
            console.log('Template image:', this.templateImage);
            this.downloadImage();
        });
    }

    handleImageUpload(e) {
        const files = e.dataTransfer ? e.dataTransfer.files : e.target.files;
        if (files.length === 0) return;

        const file = files[0];
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.crossOrigin = 'anonymous'; // Fix CORS issue for user images
            img.onload = () => {
                this.userImage = img;
                this.resetImagePosition();
                this.redraw();
                this.updateDownloadButton();
                this.updateUploadArea();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    updateUploadArea() {
        const uploadArea = document.getElementById('uploadArea');
        uploadArea.innerHTML = `
            <div class="upload-content">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                </svg>
                <p>Image uploaded successfully!</p>
                <small>Click to upload a different image</small>
            </div>
        `;
    }

    selectTemplate(templateItem) {
        // Remove active class from all templates
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to selected template
        templateItem.classList.add('active');

        // Load new template
        this.selectedTemplate = templateItem.dataset.template;
        this.loadTemplate();
    }

    loadDefaultTemplate() {
        this.loadTemplate();
    }

    loadTemplate() {
        const img = new Image();
        img.crossOrigin = 'anonymous'; // Fix CORS issue
        img.onload = () => {
            this.templateImage = img;
            this.redraw();
        };
        
        // Create a placeholder template if the image doesn't exist
        img.onerror = () => {
            console.log('Template image failed to load, creating placeholder');
            this.createPlaceholderTemplate();
        };
        
        img.src = `templates/${this.selectedTemplate}`;
    }

    createPlaceholderTemplate() {
        const placeholderCanvas = document.createElement('canvas');
        placeholderCanvas.width = 600;
        placeholderCanvas.height = 600;
        const placeholderCtx = placeholderCanvas.getContext('2d');

        // Create a birthday template design
        const gradient = placeholderCtx.createLinearGradient(0, 0, 600, 600);
        gradient.addColorStop(0, '#ff9a9e');
        gradient.addColorStop(1, '#fecfef');
        
        placeholderCtx.fillStyle = gradient;
        placeholderCtx.fillRect(0, 0, 600, 600);

        // Add decorative elements
        placeholderCtx.fillStyle = '#fff';
        placeholderCtx.font = 'bold 48px Arial';
        placeholderCtx.textAlign = 'center';
        placeholderCtx.fillText('Happy Birthday!', 300, 100);

        // Add confetti effect
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * 600;
            const y = Math.random() * 600;
            const size = Math.random() * 10 + 5;
            const hue = Math.random() * 360;
            
            placeholderCtx.fillStyle = `hsl(${hue}, 70%, 60%)`;
            placeholderCtx.fillRect(x, y, size, size);
        }

        // Create a square frame area (transparent center)
        placeholderCtx.globalCompositeOperation = 'destination-out';
        placeholderCtx.fillRect(225, 225, 150, 150); // Square cutout in center
        placeholderCtx.globalCompositeOperation = 'source-over';

        // Add border around the square cutout
        placeholderCtx.strokeStyle = '#fff';
        placeholderCtx.lineWidth = 4;
        placeholderCtx.strokeRect(223, 223, 154, 154);

        // Convert to image
        const img = new Image();
        img.onload = () => {
            this.templateImage = img;
            this.redraw();
        };
        img.src = placeholderCanvas.toDataURL();
    }

    resetImagePosition() {
        this.imagePosition = { x: 0, y: 0 };
        this.imageScale = 1;
        this.updateControls();
    }

    updateControls() {
        document.getElementById('xPosition').value = this.imagePosition.x;
        document.getElementById('yPosition').value = this.imagePosition.y;
        document.getElementById('scaleSlider').value = this.imageScale;
        document.getElementById('xValue').textContent = this.imagePosition.x;
        document.getElementById('yValue').textContent = this.imagePosition.y;
        document.getElementById('scaleValue').textContent = this.imageScale.toFixed(1);
    }

    updateScaleSlider() {
        document.getElementById('scaleSlider').value = this.imageScale;
        document.getElementById('scaleValue').textContent = this.imageScale.toFixed(1);
    }

    startDragging(e) {
        if (!this.userImage) return;
        
        this.isDragging = true;
        const rect = this.canvas.getBoundingClientRect();
        this.lastMousePos = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }

    drag(e) {
        if (!this.isDragging || !this.userImage) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const currentMousePos = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
        
        const deltaX = currentMousePos.x - this.lastMousePos.x;
        const deltaY = currentMousePos.y - this.lastMousePos.y;
        
        this.imagePosition.x += deltaX;
        this.imagePosition.y += deltaY;
        
        this.lastMousePos = currentMousePos;
        this.updateControls();
        this.redraw();
    }

    stopDragging() {
        this.isDragging = false;
    }

    handleZoom(e) {
        e.preventDefault();
        if (!this.userImage) return;
        
        const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
        this.imageScale = Math.max(0.1, Math.min(3, this.imageScale * zoomFactor));
        
        this.updateScaleSlider();
        this.redraw();
    }

    redraw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw template FIRST (background)
        if (this.templateImage) {
            this.ctx.drawImage(this.templateImage, 0, 0, this.canvas.width, this.canvas.height);
        }
        
        // Draw user image ON TOP (foreground) - SQUARE and CENTERED
        if (this.userImage) {
            this.ctx.save();
            this.ctx.translate(this.canvas.width/2 + this.imagePosition.x, this.canvas.height/2 + this.imagePosition.y);
            this.ctx.scale(this.imageScale, this.imageScale);
            
            // Make it square - use the smaller dimension to maintain aspect ratio within square
            const size = 200; // Square size - will be adjusted after analyzing your template
            const aspectRatio = this.userImage.width / this.userImage.height;
            let drawWidth, drawHeight;
            
            if (aspectRatio > 1) {
                // Landscape - fit height to square
                drawHeight = size;
                drawWidth = size * aspectRatio;
            } else {
                // Portrait - fit width to square
                drawWidth = size;
                drawHeight = size / aspectRatio;
            }
            
            // Draw as square (crop if needed)
            this.ctx.drawImage(
                this.userImage,
                -size/2,  // Center X
                -size/2,  // Center Y
                size,     // Square width
                size      // Square height
            );
            this.ctx.restore();
        }
    }

    updateDownloadButton() {
        const downloadBtn = document.getElementById('downloadBtn');
        const isReady = this.userImage && this.templateImage;
        downloadBtn.disabled = !isReady;
        
        console.log('Download button update:', {
            userImage: !!this.userImage,
            templateImage: !!this.templateImage,
            disabled: downloadBtn.disabled
        });
        
        if (isReady) {
            downloadBtn.style.opacity = '1';
            downloadBtn.style.cursor = 'pointer';
        } else {
            downloadBtn.style.opacity = '0.5';
            downloadBtn.style.cursor = 'not-allowed';
        }
    }

    downloadImage() {
        if (!this.userImage || !this.templateImage) {
            alert('Please upload an image and select a template first!');
            return;
        }
        
        try {
            console.log('Starting download process...');
            
            // Try canvas export first
            try {
                const dataURL = this.canvas.toDataURL('image/png', 1.0);
                console.log('Canvas dataURL created successfully');
                this.triggerDownload(dataURL, `birthday-post-${Date.now()}.png`);
                
                // Also create high-res version
                setTimeout(() => {
                    this.downloadHighRes();
                }, 500);
                
            } catch (canvasError) {
                console.log('Canvas export failed due to CORS, trying alternative method');
                // Alternative method: Use a different approach
                this.downloadAlternativeMethod();
            }
            
        } catch (error) {
            console.error('Download error:', error);
            alert('Download failed. This might be due to CORS restrictions. Please run this on a local server.');
        }
    }
    
    triggerDownload(dataURL, filename) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataURL;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        console.log('Triggering download for:', filename);
        link.click();
        
        setTimeout(() => {
            document.body.removeChild(link);
            console.log('Download link removed');
        }, 100);
    }
    
    downloadAlternativeMethod() {
        // Create a new canvas that doesn't have CORS issues
        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        
        // Create a simple merged image using a different approach
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 600;
        tempCanvas.height = 600;
        const tempCtx = tempCanvas.getContext('2d');
        
        // Draw white background
        tempCtx.fillStyle = '#ffffff';
        tempCtx.fillRect(0, 0, 600, 600);
        
        // Add text indicating this is a preview
        tempCtx.fillStyle = '#333';
        tempCtx.font = 'bold 24px Arial';
        tempCtx.textAlign = 'center';
        tempCtx.fillText('Birthday Post Preview', 300, 50);
        tempCtx.font = '16px Arial';
        tempCtx.fillText('(Right-click on the preview above to save)', 300, 550);
        
        // Draw user image if available
        if (this.userImage) {
            tempCtx.save();
            tempCtx.translate(300 + this.imagePosition.x, 300 + this.imagePosition.y);
            tempCtx.scale(this.imageScale, this.imageScale);
            
            const size = 200;
            tempCtx.drawImage(this.userImage, -size/2, -size/2, size, size);
            tempCtx.restore();
        }
        
        try {
            const dataURL = tempCanvas.toDataURL('image/png', 1.0);
            this.triggerDownload(dataURL, `birthday-post-preview-${Date.now()}.png`);
        } catch (e) {
            alert('Unable to download due to browser security restrictions. Please right-click on the canvas above and select "Save image as..."');
        }
    }
    
    downloadHighRes() {
        try {
            console.log('Creating high-resolution version...');
            
            // Create a high-resolution version for download
            const downloadCanvas = document.createElement('canvas');
            downloadCanvas.width = 1200; // Higher resolution
            downloadCanvas.height = 1200;
            const downloadCtx = downloadCanvas.getContext('2d');
            
            // Scale factor for high resolution
            const scaleFactor = 2;
            
            // Draw template FIRST (background)
            downloadCtx.drawImage(this.templateImage, 0, 0, downloadCanvas.width, downloadCanvas.height);
            
            // Draw user image ON TOP (foreground) - SQUARE
            downloadCtx.save();
            downloadCtx.translate(
                downloadCanvas.width/2 + this.imagePosition.x * scaleFactor,
                downloadCanvas.height/2 + this.imagePosition.y * scaleFactor
            );
            downloadCtx.scale(this.imageScale * scaleFactor, this.imageScale * scaleFactor);
            
            // Make it square for download
            const size = 200 * scaleFactor; // Scale up for high resolution
            
            downloadCtx.drawImage(
                this.userImage,
                -size/2,
                -size/2,
                size,
                size
            );
            downloadCtx.restore();
            
            // Download high-res version
            const dataURL = downloadCanvas.toDataURL('image/png', 1.0);
            const link = document.createElement('a');
            link.download = `birthday-post-hd-${Date.now()}.png`;
            link.href = dataURL;
            link.style.display = 'none';
            
            document.body.appendChild(link);
            link.click();
            
            setTimeout(() => {
                document.body.removeChild(link);
                console.log('High-res download completed');
            }, 100);
            
        } catch (error) {
            console.error('High-res download error:', error);
        }
    }
}

// Initialize the birthday post maker when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BirthdayPostMaker();
});
