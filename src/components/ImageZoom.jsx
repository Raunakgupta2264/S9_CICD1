import { useState, useRef, useCallback } from 'react';
import '../styles/ImageZoom.css';

/**
 * ImageZoom Component - Flipkart-style magnifier lens
 * 
 * IMPORTANT: The original image is NEVER resized, scaled, or transformed.
 * Only a square lens overlay appears on hover, showing magnified area
 * using background-image with dynamic background-size and background-position.
 */
const ImageZoom = ({
    src,
    alt,
    fallbackSrc = 'https://placehold.co/800x800/f1f5f9/94a3b8?text=Product'
}) => {
    const containerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [lensStyle, setLensStyle] = useState({});
    const [imageSrc, setImageSrc] = useState(src);

    // Configuration
    const LENS_SIZE = 150; // Lens size in pixels
    const ZOOM_LEVEL = 2.5; // Magnification factor

    const handleMouseMove = useCallback((e) => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();

        // Get mouse position relative to container
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate lens position (centered on cursor)
        const halfLens = LENS_SIZE / 2;
        let lensX = mouseX - halfLens;
        let lensY = mouseY - halfLens;

        // Constrain lens within container bounds
        lensX = Math.max(0, Math.min(lensX, rect.width - LENS_SIZE));
        lensY = Math.max(0, Math.min(lensY, rect.height - LENS_SIZE));

        // Calculate the center point of the lens
        const lensCenterX = lensX + halfLens;
        const lensCenterY = lensY + halfLens;

        // Calculate background-position percentages
        const bgPosX = (lensCenterX / rect.width) * 100;
        const bgPosY = (lensCenterY / rect.height) * 100;

        // Calculate background-size (zoom level * container size)
        const bgSizeX = ZOOM_LEVEL * rect.width;
        const bgSizeY = ZOOM_LEVEL * rect.height;

        setLensStyle({
            display: 'block',
            left: `${lensX}px`,
            top: `${lensY}px`,
            width: `${LENS_SIZE}px`,
            height: `${LENS_SIZE}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: `${bgSizeX}px ${bgSizeY}px`,
            backgroundPosition: `${bgPosX}% ${bgPosY}%`,
            backgroundRepeat: 'no-repeat',
        });
    }, [imageSrc]);

    const handleMouseEnter = useCallback(() => {
        setIsHovering(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovering(false);
        setLensStyle({});
    }, []);

    const handleImageError = useCallback(() => {
        if (imageSrc !== fallbackSrc) {
            setImageSrc(fallbackSrc);
        }
    }, [imageSrc, fallbackSrc]);

    // Update imageSrc when src prop changes
    if (src !== imageSrc && src !== fallbackSrc) {
        setImageSrc(src);
    }

    return (
        <div
            ref={containerRef}
            className="image-zoom-container"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Original image - NEVER transformed, scaled, or resized */}
            <img
                src={imageSrc}
                alt={alt}
                className="image-zoom-base"
                onError={handleImageError}
                draggable={false}
            />

            {/* Magnifier lens overlay - only visible on hover */}
            {isHovering && (
                <div
                    className="image-zoom-lens"
                    style={lensStyle}
                    aria-hidden="true"
                />
            )}

            {/* Hover hint - hidden on hover */}
            <div className={`image-zoom-hint ${isHovering ? 'hidden' : ''}`}>
                <span>🔍 Hover to zoom</span>
            </div>
        </div>
    );
};

export default ImageZoom;
