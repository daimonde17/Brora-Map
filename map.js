// map.js

// --- CONFIGURATION ---
const key = 'IqnUegJUuhHZkXbSXgFG'; // Your MapTiler API Key
const mapCenterLat = 58.0123; 
const mapCenterLng = -3.8523; 
const zoomLevel = 15; 

// --- GEOJSON DATA (All your marker data in one object) ---
const broraPois = {
    "type": "FeatureCollection",
    "features": [
// Marker 1: Brewery Lower Brora
{
    "type": "Feature",
    "geometry": { 
        "type": "Point", 
        "coordinates": [-3.849, 58.010]
    },
    "properties": {
        "title": "Brewery Lower Brora",
        "description": "The brewery was built in 1817 near Brora Harbour. The building was later used as a lemonade factory under Mr D Bremner, who had come from Wick. In order to encourage the use of malt liquor, in hope that in time it would supersede the use of whisky, Lady Stafford advanced £200 for the construction of a small brewery (at Brora).",
        "links": [
            { "text": "View Highland HER Record", "url": "https://her.highland.gov.uk/Monument/MHG32863" }
        ]
    }
},
       
        // Marker 2: The New Heritage Centre & The Old School
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-3.85812, 58.02396] }, // FIXED: [lng, lat]
            "properties": {
                "title": "The New Heritage Centre & The Old School",
                "description": "This building now houses the Brora Heritage Centre, showcasing local history and artifacts.",
                "image": "images/broraheritagelogo.jpg",
                "links": [ 
                    { "text": "Visit their website", "url": "https://www.broraheritage.com/" }
                ]
            }
        },
        // Marker 3: The Library
        {
            "type": "Feature", 
            "geometry": { "type": "Point", "coordinates": [-3.85395, 58.01024] }, // FIXED: [lng, lat]
            "properties": {
                "title": "The Library",
                "description": "The current library, this was built as a drill hall before the first world war. In 1914 the building was drill station for \"F\" Squadron, 2nd Lovat's Scouts and base for \"D\" Company, 5th battalion, Seaforth Highlanders.",
                "image": "images/lib.jpg",
                "links": [ 
                    { "text": "Visit their website", "url": "https://www.highlifehighland.com/libraries/brora-library-and-cultural-centre/" }
                ]
            }
        },
        // Marker 4: The Golf Course
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-3.84473002055259, 58.01218137148599] }, // FIXED: [lng, lat]
            "properties": {
                "title": "The Golf Course",
                "description": "The Golf Course Established in 1891.",
                "links": [ 
                    { "text": "Go to Golf Club Website", "url": "https://www.broragolfclub.co.uk/" }
                ]
            }
        },
        // Marker 5: Brora Rangers
        {
            "type": "Feature",
            "geometry": { 
                "type": "Point", 
                "coordinates": [-3.859770436527265, 58.008314929833396]  // FIXED: [lng, lat]
            },
            "properties": { 
                "title": "Brora Rangers - Founded in 1879",
                "description": "Dundgeon Park, home to Brora Rangers.",
                "image": "images/BR_logo.png", 
                "links": [ 
                    { "text": "Go to Club Website", "url": "https://brorarangers.football/" }
                ]
            } 
        },
        // Marker 6: Clynelish Distillery
        {
            "type": "Feature",
            "geometry": { 
                "type": "Point", 
                "coordinates": [-3.868194, 58.023816]  // FIXED: [lng, lat]
            },
            "properties": {
                "title": "Clynelish Distillery",
                "description": "Known as the 'Highland Home of Johnnie Walker,' famous for its waxy, fruity single malt.",
                "links": [ 
                    { "text": "Official Distillery Site", "url": "https://www.malts.com/en-gb/distilleries/clynelish" },
                    { "text": "Wikipedia Page", "url": "https://en.wikipedia.org/wiki/Clynelish_distillery" },
                    { "text": "Some history of the distillery", "url": "https://www.wanderingspiritsglobal.com/clynelish-brora-distillery/" }
                ]
            }
        },
        // Marker 7: Carn Liath Broch (Iron Age)
        {
            "type": "Feature",
            "geometry": { 
                "type": "Point", 
                "coordinates": [-3.912052, 57.987215] // FIXED: [lng, lat]
            },
            "properties": {
                "title": "Carn Liath Broch (Iron Age)",
                "description": "A well-preserved Iron Age broch dating back over 2,000 years, managed by Historic Environment Scotland.",
                "links": [
                    { "text": "Wikipedia Page", "url": "https://en.wikipedia.org/wiki/Carn_Liath_(broch)" },
                    { "text": "Historic Environment Scotland", "url": "https://www.historicenvironment.scot/visit-a-place/places/carn-liath-broch/" }
                ]
            }
        },
        // Marker 8: Dunrobin Castle (Stately Home)
        {
            "type": "Feature",
            "geometry": { 
                "type": "Point", 
                "coordinates": [-3.945278, 57.981944] // FIXED: [lng, lat]
            },
            "properties": {
                "title": "Dunrobin Castle",
                "description": "The stately home of the Earl of Sutherland, featuring spectacular French-style gardens and architecture dating back to the 13th century.",
"image": "images/dunrobin.jpg",
                "links": [
                    { "text": "Official Castle Website", "url": "https://www.dunrobincastle.co.uk/" },
                    { "text": "Wikipedia Page", "url": "https://en.wikipedia.org/wiki/Dunrobin_Castle" }
                ]
            }
        },
// Marker 9: The Stafford Arms Hotel (MHG32870)
{
    "type": "Feature",
    "geometry": { 
        "type": "Point", 
        "coordinates": [-3.84702, 58.00990] // Approximate coordinates for Lower Brora
    },
    "properties": {
        "title": "The Stafford Arms Hotel (Historic Inn) 🍻",
        "description": "The Stafford Arm's Inn was built in 1819 by the 1st Duke of Sutherland. The building was demolished in the 1950s.",
        
        "links": [
            { "text": "View Highland HER Record (MHG32870)", "url": "https://her.highland.gov.uk/Monument/MHG32870" },

        ]
    }
},
// Marker 10: Brora Y Station
{
    "type": "Feature",
    "geometry": { 
        "type": "Point", 
        "coordinates": [-3.84845, 58.00700] // Longitude then Latitude
    },
    "properties": {
        "title": "Brora Y Station (GCHQ) 🤫",
        "description": "A former top-secret Government listening station that operated from 1940-1986. It collected intelligence for Bletchley Park during WWII and later served as a GCHQ Cold War monitoring post.",
        "links": [
            { "text": "Read more on Wikipedia", "url": "https://en.wikipedia.org/wiki/Brora_Y_Station" },
{ "text": "It is now a less secretive Caravan Park", "url": "https://www.campingandcaravanningclub.co.uk/campsites/uk/highland/sutherland/seabreezescaravanpark/" }
        ]
    }
},
// Marker 11: Duke of Sutherland Monument (Ben Bhraggie)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [-4.006462, 57.981615] // Ben Bhraggie summit
    },
    "properties": {
        "title": "Duke of Sutherland Monument (Ben Bhraggie)",
        "description": "Locally known as \"The Mannie\", this towering monument atop Ben Bhraggie hill near Golspie commemorates George Leveson-Gower, the first Duke of Sutherland, erected in 1837. The monument has long been associated with his role in the Highland Clearances, and the funds for its construction were raised partly through a tax on the tenants who remained on the estate.",
        "links": [
            { "text": "Wikipedia Page", "url": "https://en.wikipedia.org/wiki/Ben_Bhraggie" },
            { "text": "Historic Environment Scotland (Canmore) Record", "url": "https://canmore.org.uk/site/76116/beinn-a-bhragaidh-monument-to-first-duke-of-sutherland" }
        ]
    }
},
// Marker 12: Brora Brick and Tile Works
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [-3.86636, 58.0114]
    },
    "properties": {
        "title": "Brora Brick and Tile Works 🧱",
        "description": "The brickyard at Brora started in 1814, closed in 1826, re-opened in 1873, and was taken over by the tweed firm, Hunters, in 1914. They ceased operations in 1949, but the brickyard did not close until the 1970s.",
        "links": [
            { "text": "Scottish Brick History", "url": "https://www.scottishbrickhistory.co.uk/brora-brick-and-tile-works-brora-sutherland/" }
        ]
    }
},
// Marker 13: 3 Market Street (Donald MacRae)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.849298,
            58.009197
        ]
    },
    "properties": {
        "title": "3 Market Street: Donald MacRae, Fisherman",
        "description": "This corner of today's Market Street and Elder Street was once the site of No. 3 Market St, as shared by Clyne Heritage Society;  <br>            100 YEARS AGO – FAREWELL TO ONE OF BRORA'S OLD FISHERMEN<br><br>Brora, December 1926<br><br>A century ago, the Northern Times reported the death of Donald MacRae, a fisherman at 3 Market Street, Brora, describing him as a well-known and highly respected member of the community.<br><br>Donald was 73-years-old and belonged to what the newspaper called \"the old school of fishermen\", men whose way of life was already disappearing from the village.<br><br>Despite his advancing years, he remained active and took a keen interest in everything connected with his native parish.<br><br>Indeed, only a few weeks before his death, Donald had been well enough to travel to Helmsdale with some of Brora's young men. It is a touching detail, suggesting that he still enjoyed the company of a younger generation.<br><br>Sadly, he became unwell shortly afterwards and died peacefully on Thursday, 9th December 1926.<br><br>A staunch member of the Free Church, Donald was a regular worshipper. He left a widow, two daughters and two sons.<br><br>His funeral took place on Saturday at Clyne New Cemetery, with the Rev. Mr MacNaughton and the Rev. Mr Campbell of the United Free Church officiating.<br><br>The obituary reminds us that Brora's fishing heritage was not simply about boats, nets and catches.<br><br>It was about generations of families, traditions and individuals whose lives helped shape the community.<br><br>Does anyone recognise the Macrae family of Market Street, or know more about Donald and his descendants?<br><br>📜 Source: Northern Times, 16th December 1926, page 5..</em>",
        "image": "images/market%20st.jpeg"
    }
},
// Marker 14: Red Row (photo)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.84669,
            58.00914
        ]
    },
    "properties": {
        "title": "Red Row",
        "description": "A wintery view up Red Row<br><br><em>Photo: Dave</em>",
        "image": "images/winter_cottage.jpg",
        "icon": "camera",
        "pin_color": "green"
    }
},
// Marker 15: Market St (photo)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.847403,
            58.008509
        ]
    },
    "properties": {
        "title": "Market St",
        "description": "A wintery view up Market St<br><br><em>Photo: Dave</em>",
        "image": "images/market_st.jpg",
        "icon": "camera",
        "pin_color": "green"
    }
},
// Marker 16: Aurora from the Harbour (photo)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.849387,
            58.011142
        ]
    },
    "properties": {
        "title": "Aurora from the Harbour",
        "description": "<em>Photo: Dave</em>",
        "image": "images/harbour_aurora.jpg",
        "icon": "camera",
        "pin_color": "green"
    }
},
// Marker 17: The Cathie 2 (photo)
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.846838,
            58.009796
        ]
    },
    "properties": {
        "title": "The Cathie 2",
        "description": "<em>Photo: Dave</em>",
        "image": "images/cathie_2.jpg",
        "icon": "camera",
        "pin_color": "green"
    }
},
// Marker 18: The Terrace
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.8534,
            58.0129
        ]
    },
    "properties": {
        "title": "The Terrace",
        "description": "A row of ten red-brick houses, dated 1875, built by the 3rd Duke of Sutherland for his workers. They probably housed staff of the Duke's woollen mill, though this is not proven.<br><br>The bricks came from Brora's own brickworks, which the 3rd Duke reopened in 1873. A brick terrace like this is unusual in the Highlands. Look for the date stone on the south gable.",
        "links": [
            {
                "text": "Highland HER record (MHG9771)",
                "url": "https://her.highland.gov.uk/Monument/MHG9771"
            },
            {
                "text": "Canmore record",
                "url": "https://canmore.org.uk/site/6970"
            },
            {
                "text": "Listed building description",
                "url": "https://britishlistedbuildings.co.uk/200330917"
            }
        ]
    }
},
// Marker 19: The Sutherland Arms Hotel
{
    "type": "Feature",
    "geometry": {
        "type": "Point",
        "coordinates": [
            -3.855311,
            58.011226
        ]
    },
    "properties": {
        "title": "The Sutherland Arms Hotel",
        "description": "Known locally as \"The SA\", this hotel on Fountain Square dates from 1818. A local history says it was built by a Mr Gordon of Embo.<br><br>In the 1870s the Ordnance Survey recorded it as a two-storey, slated hotel in good repair, owned by the Duke of Sutherland. Switch to the 25-inch map and you will see it marked \"Hotel\" on this spot.<br><br>In later years it was called the Sutherland Inn, and its downstairs bar was known as Annie's Bar. It closed in September 2025 and reopened on 18 December 2026.",
        "links": [
            {
                "text": "Old photo of the hotel (Am Baile)",
                "url": "https://www.ambaile.org.uk/asset/32175/"
            },
            {
                "text": "Ordnance Survey Name Book, 1871-1875",
                "url": "https://scotlandsplaces.gov.uk/digital-volumes/ordnance-survey-name-books/sutherland-os-name-books-1871-1875/sutherland-volume-02/44"
            },
            {
                "text": "History of Brora village",
                "url": "https://www.highlandbrora.com/history.html"
            },
            {
                "text": "Northern Times: the 2026 reopening",
                "url": "https://www.northern-times.co.uk/news/brora-s-sutherland-arms-hotel-reopens-tonight-after-months-o-452985/"
            }
        ]
    }
}
    ] 
};


// --- ERROR CHECKING ---
console.log("Map script loaded");
console.log("Map center:", mapCenterLat, mapCenterLng);
console.log("Number of POIs:", broraPois.features.length);

// --- MAP INITIALIZATION ---
const map = L.map('map').setView([mapCenterLat, mapCenterLng], zoomLevel); 

// --- BASEMAPS DEFINITION ---

// 1. MapTiler Historical Map
const maptilerLayer = L.tileLayer(`https://api.maptiler.com/tiles/uk-osgb10k1888/{z}/{x}/{y}.png?key=${key}`,{
    tileSize: 512,
    zoomOffset: -1,
    minZoom: 1,
    attribution: "&copy; <a href='https://www.maptiler.com/copyright/' target='_blank'>MapTiler</a> &copy; <a href='https://www.nls.uk/copyright/' target='_blank'>National Library of Scotland</a> &copy; <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap contributors</a>",
    crossOrigin: true
});
// Add this new layer to your map.js (keep your existing layers)
const nls25inchLayer = L.tileLayer('https://mapseries-tilesets.s3.amazonaws.com/25_inch/scotland_2/{z}/{x}/{y}.png', {
    minZoom: 10,
    maxZoom: 18,
    attribution: '&copy; National Library of Scotland',
    bounds: [[54.5, -6.5], [61.5, -0.5]] // Covers all of Scotland
});

// 2. OpenStreetMap Standard Layer (Modern reference)
const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
});

const baseLayers = {
    "25-inch Historical (NLS)": nls25inchLayer,
    "Historical (MapTiler 1888)": maptilerLayer,
    "Modern (OpenStreetMap)": osmLayer 
};

// Start with the new 25-inch map as default
nls25inchLayer.addTo(map);

// Start the map with the 1888 layer
maptilerLayer.addTo(map); 

// --- MARKER DISPLAY LOGIC (UPDATED FOR MULTIPLE LINKS) ---

const markerGroup = L.featureGroup().addTo(map); // Add to map immediately

L.geoJSON(broraPois, {
    // 1. pointToLayer is used for custom icon logic (for Points only)
    pointToLayer: function (feature, latlng) {
        if (feature.geometry.type === 'Point') {
            if (feature.properties.is_special) {
                const redIcon = L.AwesomeMarkers.icon({
                    icon: 'home', 
                    markerColor: 'red',
                    prefix: 'fa' 
                });
                return L.marker(latlng, {icon: redIcon});
            }
            const blueIcon = L.AwesomeMarkers.icon({
                ...(feature.properties.icon && { icon: feature.properties.icon }),
                markerColor: feature.properties.pin_color || 'blue',
                prefix: 'fa'
            });
            return L.marker(latlng, {icon: blueIcon});
        }
        // For non-Point geometries, return null (they'll be handled by style function)
        return null;
    },

    // 2. ADD THIS NEW STYLE FUNCTION for Polygons
    style: function(feature) {
        if (feature.geometry.type === 'Polygon') {
            return {
                fillColor: feature.properties.color || '#3388ff', // Use custom color or default blue
                fillOpacity: feature.properties.fillOpacity || 0.2,
                color: feature.properties.strokeColor || feature.properties.color || '#3388ff',
                weight: feature.properties.weight || 2,
                opacity: feature.properties.opacity || 1.0
            };
        }
        // For points, return empty object (use default styles)
        return {};
    },

    // 3. onEachFeature is used for popup logic (same as before)
    onEachFeature: function(feature, layer) {
        const props = feature.properties;
        
        let linksHTML = '';
        if (props.links && Array.isArray(props.links)) {
            linksHTML = props.links.map(link => 
                `<p><a href="${link.url}" target="_blank">${link.text}</a></p>`
            ).join('');
        }
        
        let popupContent = `
            <h3>${props.title}</h3>
            ${props.description ? `<p>${props.description}</p>` : ''}
            ${props.image ? `<img src="${props.image}" alt="${props.title}" class="popup-photo" title="Tap to enlarge" style="width:100%; max-height:200px; object-fit:contain; margin-bottom:5px; cursor:zoom-in;">` : ''}
            ${linksHTML}
        `;

        layer.bindPopup(popupContent, { maxHeight: 300 });
        if (props.open_popup) {
            setTimeout(() => {
                layer.openPopup();
            }, 500);
        }
    }
}).addTo(markerGroup);

// --- LAYER CONTROL ---
const overlayLayers = {
    "Points of Interest": markerGroup
};

// Optional family-history layer (massey-layer.js). Off by default; the map still works without it.
let masseyLayer = null;
if (typeof buildMasseyLayer === 'function') {
    masseyLayer = buildMasseyLayer();
    overlayLayers["Massey family (Cheshire)"] = masseyLayer;
}

// This line adds the Map Options control to the map!
L.control.layers(baseLayers, overlayLayers).addTo(map);
if (masseyLayer && typeof addMasseyZoomButton === 'function') {
    addMasseyZoomButton(map, masseyLayer);
}

// --- INTRODUCTION BOX CLOSE FUNCTIONALITY ---
document.addEventListener('DOMContentLoaded', function() {
    const introBox = document.getElementById('intro-box');
    const closeButton = document.getElementById('close-intro');
    
    if (closeButton && introBox) {
        closeButton.addEventListener('click', function() {
            introBox.classList.add('hidden');
        });
    }
});

// --- TAP A PHOTO TO VIEW IT FULL SCREEN ---
// (listens in the capture phase because Leaflet popups stop clicks from bubbling)
document.addEventListener('click', function(e) {
    if (!e.target.classList || !e.target.classList.contains('popup-photo')) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed; top:0; right:0; bottom:0; left:0; z-index:10000; background:rgba(0,0,0,0.92); display:flex; align-items:center; justify-content:center; cursor:zoom-out;';

    const big = document.createElement('img');
    big.src = e.target.src;
    big.alt = e.target.alt;
    big.style.cssText = 'max-width:96%; max-height:96%; object-fit:contain;';
    overlay.appendChild(big);

    function close() {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
    }
    function onKey(ev) {
        if (ev.key === 'Escape') close();
    }
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
}, true);
