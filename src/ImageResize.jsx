import React, { useState } from 'react'

function ImageResize() {
    const [image, setImage] = useState(null);
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const [percentage, setPercentage] = useState("");
    const [quality, setQuality] = useState(80);
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            console.log("reader", reader);

            reader.onload = () => {
                setImage(reader.result);
            }
            reader.readAsDataURL(file);
        }
    }
    const handleResizeAndCompress = () => {
        
    }
    return (
        <div className='container'>
            <h1>Image Resizer And Compressor</h1>
            <div className='image-upload'>
                <label className='upload-label' htmlFor="imageInput">
                    Upload an Image</label>
                <input type="file" id="imageInput" onChange={handleImageChange} />
            </div>
            {image && (
                <div id='action-form'>
                    <div className='output'>
                        <h2 className='preview-label'>Preview</h2>
                        <img id='preview' src={image} alt="Preview" />
                        <p id='image-dimensions' style={{ marginTop: "10px" }}></p>
                    </div>

                    <div className='controls'>
                        <div className='control-group'>
                            <label htmlFor="width">Width</label>
                            <input type="number"
                                id='width'
                                placeholder='width'
                                value={width}
                                onChange={(e) => setWidth(e.target.value)} />
                        </div>
                        <div className='control-group'>
                            <label htmlFor="height">Height</label>
                            <input type="number"
                                id='height'
                                placeholder='height'
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                            />
                        </div>
                        <div className='control-group'>
                            <label htmlFor="percentage">Percentage:</label>
                            <input type="number"
                                id='percentage'
                                value={percentage}
                                placeholder='percentage'
                                onChange={(e) => setPercentage(e.target.value)}
                            />
                        </div>
                        <div className='control-group quality-group'>
                            <label htmlFor="quality">Quality:</label>
                            <input type="range"
                                id="quality"
                                min='1'
                                max='100'
                                value={quality}
                                onChange={(e) => setQuality(e.target.value)}
                            />
                            <span id='quality-value' className='quality-value'>{quality}</span>
                        </div>
                        <button className='resizeButton' id='resizeButton' onClick={handleResizeAndCompress}>
                            Resize & Compress
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ImageResize
