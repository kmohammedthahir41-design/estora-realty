// ==========================================
// ESTORA REALTY - MAIN JAVASCRIPT
// ==========================================


// STARTER PROPERTY DATA
const starterProperties = [
    {
        id: 1,
        title: "Contemporary 3 BHK Residence",
        location: "OMR, Chennai",
        price: "₹1.25 crore",
        amount: 12500000,
        type: "Apartment",
        category: "Buy",
        beds: 3,
        baths: 3,
        area: "1,850 sq.ft",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
        description: "A spacious modern residence with generous natural light and thoughtfully planned living spaces."
    },
    {
        id: 2,
        title: "Garden View 2 BHK Apartment",
        location: "Whitefield, Bengaluru",
        price: "₹32,000 / month",
        amount: 32000,
        type: "Apartment",
        category: "Rent",
        beds: 2,
        baths: 2,
        area: "1,180 sq.ft",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
        description: "A comfortable apartment close to everyday conveniences and major employment hubs."
    },
    {
        id: 3,
        title: "Private Poolside Villa",
        location: "Kokapet, Hyderabad",
        price: "₹2.4 crore",
        amount: 24000000,
        type: "Villa",
        category: "Buy",
        beds: 4,
        baths: 4,
        area: "3,100 sq.ft",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
        description: "A contemporary villa concept with open living areas and a private outdoor retreat."
    },
    {
        id: 4,
        title: "Grade A Office Space",
        location: "BKC, Mumbai",
        price: "₹1.8 lakh / month",
        amount: 180000,
        type: "Office",
        category: "Commercial",
        beds: 0,
        baths: 2,
        area: "2,000 sq.ft",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
        description: "A professional office environment suitable for a growing business."
    },
    {
        id: 5,
        title: "Residential Plot Opportunity",
        location: "Saravanampatti, Coimbatore",
        price: "₹48 lakh",
        amount: 4800000,
        type: "Plot",
        category: "Buy",
        beds: 0,
        baths: 0,
        area: "2,400 sq.ft",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
        description: "A sample residential plot listing for buyers exploring future development."
    },
    {
        id: 6,
        title: "Bright 1 BHK City Apartment",
        location: "Velachery, Chennai",
        price: "₹18,000 / month",
        amount: 18000,
        type: "Apartment",
        category: "Rent",
        beds: 1,
        baths: 1,
        area: "720 sq.ft",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
        description: "A compact, bright apartment suited to a single professional or couple."
    }
];


// PROPERTY CACHE
let propertiesCache = starterProperties;

function getProperties() {
    return propertiesCache;
}

function saveProperties(properties) {
    propertiesCache = properties;
}


// PROPERTY CARD
function card(p) {

    return `
        <article class="property-card">

            <a href="property.html?id=${encodeURIComponent(p.id)}">
                <div class="property-image"
                    style="background-image:url('${p.image || starterProperties[0].image}')">

                    <span class="badge">${p.category}</span>

                </div>
            </a>

            <div class="property-info">

                <h3>${p.title}</h3>

                <div class="location">⌖ ${p.location}</div>

                <div class="price">${p.price}</div>

                <div class="features">
                    <span>${p.type}</span>
                    ${p.beds ? `<span>${p.beds} Beds</span>` : ''}
                    <span>${p.area}</span>
                </div>

                <a class="card-link" href="property.html?id=${encodeURIComponent(p.id)}">
                    VIEW PROPERTY DETAILS →
                </a>

            </div>

        </article>
    `;
}


// RENDER PROPERTY GRID
function renderGrid(id, items) {

    const element = document.getElementById(id);

    if (element) {

        element.innerHTML = items.length
            ? items.map(card).join('')
            : '<p class="muted">No matching properties found.</p>';

    }
}


// ==========================================
// MAIN WEBSITE
// ==========================================

document.addEventListener('DOMContentLoaded', async () => {


    // LOAD PROPERTIES FROM SUPABASE

    try {

        const { data, error } = await supabaseClient
            .from('properties')
            .select('*')
            .eq('status', 'available');

        if (error) {
            throw error;
        }

        if (data) {

            propertiesCache = data.map(p => ({

                id: p.id,
                title: p.title,
                location: p.location,

                price: '₹' + Number(p.price).toLocaleString('en-IN') +
                    (p.listing_type === 'Rent' ? ' / month' : ''),

                amount: Number(p.price),

                type: p.property_type,
                category: p.listing_type,

                beds: p.bedrooms,
                baths: p.bathrooms,

                area: Number(p.area_sqft).toLocaleString('en-IN') + ' sq.ft',

                image: p.image_url,
                description: p.description

            }));

        }

        console.log("Supabase properties loaded:", propertiesCache);

    } catch (error) {

        console.error("Could not load Supabase properties:", error);

        console.log("Using starter properties as fallback.");

        propertiesCache = starterProperties;

    }


    const props = getProperties();


    // HOMEPAGE FEATURED PROPERTIES

    renderGrid('featured-grid', props.slice(0, 3));


    // RENT PAGE

    renderGrid(
        'rent-grid',
        props.filter(p => p.category === 'Rent')
    );


    // COMMERCIAL PAGE

    renderGrid(
        'commercial-grid',
        props.filter(p => p.category === 'Commercial')
    );


    // ==========================================
    // BUY PAGE FILTERS
    // ==========================================

    const listing = document.getElementById('listing-grid');

    if (listing) {

        const locationFilter = document.getElementById('filter-location');
        const typeFilter = document.getElementById('filter-type');
        const budgetFilter = document.getElementById('filter-budget');
        const applyButton = document.getElementById('apply-filters');
        const resultCount = document.getElementById('result-count');

        const draw = () => {

            let items = getProperties().filter(
                p => p.category === 'Buy'
            );

            const loc = locationFilter ? locationFilter.value.toLowerCase() : '';
            const typ = typeFilter ? typeFilter.value : '';
            const budget = budgetFilter ? budgetFilter.value : '';

            if (loc) {
                items = items.filter(
                    p => p.location.toLowerCase().includes(loc)
                );
            }

            if (typ) {
                items = items.filter(p => p.type === typ);
            }

            if (budget) {
                items = items.filter(
                    p => p.amount <= Number(budget)
                );
            }

            renderGrid('listing-grid', items);

            if (resultCount) {
                resultCount.textContent =
                    `${items.length} properties found`;
            }

        };

        draw();

        if (applyButton) {
            applyButton.addEventListener('click', draw);
        }

    }


    // ==========================================
    // HOMEPAGE SEARCH
    // ==========================================

    const homeForm = document.getElementById('home-search');

    if (homeForm) {

        let mode = 'buy';

        document.querySelectorAll('.tab').forEach(tab => {

            tab.addEventListener('click', () => {

                document.querySelectorAll('.tab').forEach(
                    item => item.classList.remove('active')
                );

                tab.classList.add('active');

                mode = tab.dataset.mode;

            });

        });


        homeForm.addEventListener('submit', e => {

            e.preventDefault();

            const loc = document.getElementById('home-location').value;
            const type = document.getElementById('home-type').value;

            const target = mode === 'rent'
                ? 'rent.html'
                : mode === 'commercial'
                    ? 'commercial.html'
                    : 'buy.html';

            const params = new URLSearchParams();

            if (loc) params.set('location', loc);
            if (type) params.set('type', type);

            location.href = target + '?' + params.toString();

        });

    }


    // ==========================================
    // PROPERTY DETAILS PAGE
    // ==========================================

    const detail = document.getElementById('property-detail');

    if (detail) {

        const id = new URLSearchParams(location.search).get('id');

        const property = getProperties().find(
            p => String(p.id) === String(id)
        );

        if (property) {

            detail.innerHTML = `

                <div class="detail-layout">

                    <div>

                        <div class="detail-photo"
                            style="background-image:url('${property.image}')">
                        </div>

                        <p class="eyebrow" style="margin-top:30px">
                            PROPERTY OVERVIEW
                        </p>

                        <h2>${property.title}</h2>

                        <p class="muted">${property.description}</p>

                        <div class="features">
                            <span>${property.type}</span>
                            ${property.beds ? `<span>${property.beds} Bedrooms</span>` : ''}
                            <span>${property.area}</span>
                        </div>

                    </div>


                    <aside class="detail-card">

                        <span class="badge">${property.category}</span>

                        <h1>${property.title}</h1>

                        <p class="location">⌖ ${property.location}</p>

                        <div class="price">${property.price}</div>

                        <p class="muted">
                            Interested in this property? Send an enquiry and our team can contact you.
                        </p>

                        <form class="demo-form">

                            <label>
                                Your name
                                <input required placeholder="Full name">
                            </label>

                            <label>
                                Phone number
                                <input required type="tel" placeholder="+91">
                            </label>

                            <label>
                                Message
                                <textarea rows="3" placeholder="I would like to know more"></textarea>
                            </label>

                            <button class="btn primary" type="submit">
                                Request a callback
                            </button>

                            <p class="form-message"></p>

                        </form>

                    </aside>

                </div>

            `;

        } else {

            detail.innerHTML = '<p class="muted">Property not found.</p>';

        }

    }


    // ==========================================
    // SUPABASE ENQUIRY FORM
    // ==========================================

    document.querySelectorAll('.demo-form').forEach(form => {

        form.addEventListener('submit', async e => {

            e.preventDefault();

            const message = form.querySelector('.form-message');
            const button = form.querySelector('button[type="submit"]');

            const name = form.querySelector(
                'input[placeholder="Full name"]'
            ).value.trim();

            const phone = form.querySelector(
                'input[type="tel"]'
            ).value.trim();

            const enquiryMessage = form.querySelector('textarea').value.trim();

            const propertyId = new URLSearchParams(
                window.location.search
            ).get('id');


            button.disabled = true;
            button.textContent = 'Sending...';

            try {

                const { error } = await supabaseClient
                    .from('enquiries')
                    .insert([{

                        property_id: propertyId || null,
                        customer_name: name,
                        customer_phone: phone,
                        message: enquiryMessage || 'Interested in this property.'

                    }]);


                if (error) {

                    console.error('Enquiry error:', error);

                    message.textContent =
                        'Database error: ' + error.message;

                } else {

                    message.textContent =
                        'Thank you! Your enquiry has been submitted successfully.';

                    form.reset();

                }

            } catch (error) {

                console.error('Enquiry submission failed:', error);

                message.textContent =
                    'Unable to send enquiry. Please try again.';

            }

            button.disabled = false;
            button.textContent = 'Request a callback';

        });

    });


    // ==========================================
    // MOBILE MENU
    // ==========================================

    const menu = document.querySelector('.menu-btn');

    if (menu) {

        const nav = document.querySelector('nav');

        if (nav) {

            menu.addEventListener('click', () => {
                nav.classList.toggle('open');
            });

        }

    }


    // ==========================================
    // DEMO ADMIN DASHBOARD
    // ==========================================

    const adminList = document.getElementById('admin-list');

    if (adminList) {

        const drawAdmin = () => {

            const properties = getProperties();

            adminList.innerHTML = properties.map(p => `

                <tr>

                    <td>${p.title}</td>

                    <td>${p.location}</td>

                    <td>${p.price}</td>

                    <td>${p.category}</td>

                    <td>
                        <button data-edit="${p.id}">Edit</button>
                        ·
                        <button data-delete="${p.id}">Delete</button>
                    </td>

                </tr>

            `).join('');


            const total = document.getElementById('metric-total');
            const sale = document.getElementById('metric-sale');
            const rent = document.getElementById('metric-rent');

            if (total) total.textContent = properties.length;

            if (sale) {
                sale.textContent = properties.filter(
                    p => p.category === 'Buy'
                ).length;
            }

            if (rent) {
                rent.textContent = properties.filter(
                    p => p.category === 'Rent'
                ).length;
            }

        };


        drawAdmin();


        const form = document.getElementById('admin-form');

        if (form) {

            const clear = () => {

                form.reset();

                document.getElementById('edit-id').value = '';

                document.getElementById('editor-title').textContent =
                    'Add a property';

            };


            document.getElementById('new-property').onclick = () => {

                clear();

                document.getElementById(
                    'property-editor'
                ).scrollIntoView({ behavior: 'smooth' });

            };


            document.getElementById('cancel-edit').onclick = clear;


            adminList.addEventListener('click', e => {

                const edit = e.target.dataset.edit;
                const del = e.target.dataset.delete;

                let properties = getProperties();


                if (edit) {

                    const p = properties.find(
                        x => String(x.id) === edit
                    );

                    if (p) {

                        document.getElementById('edit-id').value = p.id;
                        document.getElementById('p-title').value = p.title;
                        document.getElementById('p-location').value = p.location;
                        document.getElementById('p-price').value = p.price;
                        document.getElementById('p-type').value = p.type;
                        document.getElementById('p-category').value = p.category;
                        document.getElementById('p-image').value = p.image || '';

                        document.getElementById('editor-title').textContent =
                            'Edit property';

                        document.getElementById(
                            'property-editor'
                        ).scrollIntoView({ behavior: 'smooth' });

                    }

                }


                if (del) {

                    if (confirm('Delete this demo listing?')) {

                        saveProperties(
                            properties.filter(
                                x => String(x.id) !== del
                            )
                        );

                        drawAdmin();

                    }

                }

            });


            form.addEventListener('submit', e => {

                e.preventDefault();

                let properties = getProperties();

                const id = document.getElementById('edit-id').value;

                const item = {

                    id: id ? id : Date.now(),

                    title: document.getElementById('p-title').value,

                    location: document.getElementById('p-location').value,

                    price: document.getElementById('p-price').value,

                    amount: 0,

                    type: document.getElementById('p-type').value,

                    category: document.getElementById('p-category').value,

                    beds: 0,

                    baths: 0,

                    area: 'Details on request',

                    image: document.getElementById('p-image').value ||
                        starterProperties[0].image,

                    description: 'Sample listing added from the demonstration admin dashboard.'

                };


                if (id) {

                    properties = properties.map(p =>
                        String(p.id) === id ? { ...p, ...item } : p
                    );

                } else {

                    properties.unshift(item);

                }


                saveProperties(properties);

                drawAdmin();

                clear();


                const adminMessage = document.getElementById('admin-message');

                if (adminMessage) {

                    adminMessage.textContent =
                        'Listing saved in this browser demo.';

                }

            });

        }

    }


    console.log("ESTORA REALTY JavaScript loaded.");

});