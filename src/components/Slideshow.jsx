import React from 'react'

function Slideshow({ data = [], autoPlayTime = 4000 }) {
    return (
        <div className="slideshow-container">
            {data.length === 0 ? (
                <p>មិនមានរូបភាពសម្រាប់បង្ហាញឡើយ</p>
            ) : (
                data.map((item, index) => (
                    <div key={index} className="slide">
                        <img src={item.url} alt={item.title} />
                        <p>ស្លាយនឹងប្តូររៀងរាល់ {autoPlayTime / 1000} វិនាទី</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default Slideshow