
/**
 * =========================================================================
 * PLUTO HOME - MASTER INTERACTIVE CORE RUNTIME ARCHITECTURE
 * =========================================================================
 * Verified Brand Configurations:
 * - Brand Name: Pluto Home
 * - Active WhatsApp Number: +91 9355630402
 * - Live Database API: https://sheetdb.io/api/v1/jwysmbur9ttfn
 * - Administrative Update Passcode: 651506
 * =========================================================================
 */

// --- MODULE 1: GLOBAL BRAND CONFIGURATION ENGINE ---
const PLUTO_CONFIG = {
    whatsapp_number: "919355630402",
    sheetdb_api_url: "https://sheetdb.io/api/v1/jwysmbur9ttfn",
    flipkart_search_base: "https://www.flipkart.com/search?q=plutohome&marketplace=FLIPKART&widgetUniqueId=9&as-show=on&pageUID=1781347076147",
    local_storage_key: "plutoi_custom_products",
    admin_passcode: "651506",
    master_excel_url: "https://docs.google.com/spreadsheets/d/1vig9sy3xk8Sc7_Cqkuwdol9WLjP-3aDm0dHD4KG8tvo/edit"
};

document.addEventListener("DOMContentLoaded", () => {
    
    // Core Layout DOM Node Targets
    const plutoGridContainer = document.querySelector("#pluto_product_grid");
    const mainHeaderElement = document.querySelector(".main-header");
    const filterButtons = document.querySelectorAll(".filter-btn");

    /**
     * Data Protection Utility: Escapes text blocks to shield the document 
     * layer from cross-site scripting vulnerabilities and template structural breaks.
     */
    function escapeHtml(text) {
        if (!text) return '';
        const characterMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return String(text).replace(/[&<>"']/g, (match) => characterMap[match]);
    }

    // --- MODULE 2 & 3: DATABASE COMPILER ENGINE (SHEETDB & LOCALSTORAGE) ---
    async function executeMasterDataPipeline() {
        if (!plutoGridContainer) {
            console.warn("Pluto Pipeline Exception: Target mount container node #pluto_product_grid was not found in DOM wireframe.");
            return;
        }

        let databaseProducts = [];

        // Step A: Fetch data stream from SheetDB endpoint
        try {
            console.log("Pluto Pipeline: Initiating handshake extraction with SheetDB cloud database matrix...");
            const apiResponse = await fetch(PLUTO_CONFIG.sheetdb_api_url);
            
            if (apiResponse.ok) {
                databaseProducts = await apiResponse.json();
                console.log(`Pluto Pipeline: Successfully ingested ${databaseProducts.length} entries from live spreadsheet.`);
            } else {
                console.error(`Pluto Pipeline: Cloud endpoint returned an operational error code: ${apiResponse.status}`);
            }
        } catch (networkError) {
            console.error("Pluto Pipeline Error: Cloud connection dropped. Dropping back to local assets array context.", networkError);
        }

        // Step B: Inject any supplemental custom admin products saved inside localStorage
        try {
            const cachedProducts = JSON.parse(localStorage.getItem(PLUTO_CONFIG.local_storage_key)) || [];
            if (cachedProducts.length > 0) {
                console.log(`Pluto Pipeline: Appending ${cachedProducts.length} administrative memory records to execution stack.`);
                databaseProducts = [...databaseProducts, ...cachedProducts];
            }
        } catch (storageError) {
            console.error("Pluto Pipeline Warning: Local storage partition reading sequence interrupted.", storageError);
        }

        // Wipe out the 'Loading Pluto Home collections...' text completely from view
        plutoGridContainer.innerHTML = "";

        // Step C: Validate if aggregate pool array contains row metrics
        if (databaseProducts.length === 0) {
            plutoGridContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; color: #86868b; padding: 60px; font-family: -apple-system, sans-serif;">
                    <p style="font-size: 16px; margin-bottom: 8px;">Our digital catalog is currently undergoing inventory refresh.</p>
                    <p style="font-size: 13px; color: #a1a1a6;">Please check back shortly, explore on Flipkart, or connect directly through our WhatsApp portal.</p>
                </div>`;
            return;
        }

        // Step D: Loop through data rows and append physical HTML card objects to the UI grid
        databaseProducts.forEach(item => {
            const basePriceValue = parseFloat(item.product_price) || 0;
            
            // Auto-calculate 5% reduction matrix if specific discounted price metric column is omitted
            const finalDiscountedValue = item.discounted_price 
                ? parseFloat(item.discounted_price) 
                : Math.round(basePriceValue * 0.95);

            // Setup proper marketplace external fallback linkages
            const validFlipkartRoute = item.flipkart_link || PLUTO_CONFIG.flipkart_search_base;

            // Formulate standard pre-filled text encryption layout for WhatsApp routing links
            const orderContextString = `Hi Pluto Home! I am highly interested in ordering your "${item.product_name}" directly through your website catalog to avail of the special 5% direct order discount privilege. Please verify payment options and delivery dispatch timelines.`;
            const secureUrlEncryptedText = encodeURIComponent(orderContextString);
            const personalizedWhatsAppRoute = `https://wa.me/${PLUTO_CONFIG.whatsapp_number}?text=${secureUrlEncryptedText}`;

            // Clean data checks for image URLs to handle broken formats safely
            const liveImageSrc = (item.product_image && String(item.product_image).startsWith('http')) 
                ? item.product_image 
                : 'images/product_placeholder.png';

            // Render complete card template matching the luxury dark theme (No white box, constrained layout size)
            const structuralCardHTML = `
                <div class="product-card" data-category="${escapeHtml(item.category || 'all')}" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 16px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; max-width: 360px; width: 100%; margin: 0 auto; box-sizing: border-box; backdrop-filter: blur(20px); transition: transform 0.3s ease, box-shadow 0.3s ease;">
                    <div class="product-image-container" style="text-align: center; margin-bottom: 20px; position: relative; background: rgba(255, 255, 255, 0.02); border-radius: 12px; padding: 16px; height: 220px; display: flex; align-items: center; justify-content: center; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.04);">
                        <img src="${liveImageSrc}" alt="${escapeHtml(item.product_name)}" class="product-image" style="max-height: 100%; max-width: 100%; object-fit: contain; border-radius: 6px;">
                        <span class="product-tag" style="position: absolute; top: 12px; left: 12px; background: rgba(255, 255, 255, 0.1); color: #fff; font-size: 10px; font-weight: 600; padding: 4px 10px; border-radius: 20px; font-family: sans-serif; text-transform: uppercase; letter-spacing: 0.8px; backdrop-filter: blur(5px); border: 1px solid rgba(255, 255, 255, 0.1);">Exclusive</span>
                    </div>
                    <div class="product-info" style="display: flex; flex-direction: column; flex-grow: 1;">
                        <h3 class="product-name" style="font-size: 18px; font-weight: 500; color: #f5f5f7; margin-bottom: 10px; font-family: 'Outfit', sans-serif; line-height: 1.4; letter-spacing: -0.2px;">${escapeHtml(item.product_name)}</h3>
                        <p class="product-description" style="font-size: 13px; color: #86868b; margin-bottom: 20px; line-height: 1.6; flex-grow: 1; font-family: 'Inter', sans-serif;">${escapeHtml(item.product_description || 'Premium curation designed to elevate modern interior living spaces.')}</p>
                        
                        <div class="product-meta" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-top: 1px solid rgba(255, 255, 255, 0.06); padding-top: 14px;">
                            <span class="product-material" style="font-size: 12px; color: #86868b; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">${escapeHtml(item.product_material || 'Pluto Luxury')}</span>
                            <div class="price-container" style="display: flex; flex-direction: column; align-items: flex-end; font-family: 'Inter', sans-serif;">
                                <span class="old-price" style="text-decoration: line-through; color: #6e6e73; font-size: 13px; margin-bottom: 2px;">₹${basePriceValue.toLocaleString('en-IN')}</span>
                                <span class="price" style="font-size: 19px; font-weight: 600; color: #30d158; display: flex; align-items: center; gap: 6px;">₹${finalDiscountedValue.toLocaleString('en-IN')} <small style="font-size: 10px; background: rgba(48, 209, 88, 0.1); color: #30d158; padding: 2px 6px; border-radius: 4px; font-weight: 600; vertical-align: middle;">-5%</small></span>
                            </div>
                        </div>
                        
                        <div class="product-actions" style="display: grid; grid-template-columns: 1fr; gap: 10px;">
                            <a href="${validFlipkartRoute}" target="_blank" class="btn btn-flipkart" style="display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; background: transparent; border: 1px solid rgba(255, 255, 255, 0.2); color: #f5f5f7; padding: 12px; border-radius: 8px; font-size: 13px; font-weight: 500; transition: background 0.2s;">
                                <i data-lucide="shopping-bag" class="btn-icon" style="width: 16px; height: 16px;"></i>
                                Buy on Flipkart
                            </a>
                            <a href="${personalizedWhatsAppRoute}" target="_blank" class="btn btn-whatsapp" style="display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none; background: #30d158; color: #fff; padding: 12px; border-radius: 8px; font-size: 13px; font-weight: 600; transition: background 0.2s;">
                                <div class="whatsapp-btn-content" style="display: flex; align-items: center; gap: 6px;">
                                    <i data-lucide="message-circle" class="btn-icon" style="width: 16px; height: 16px;"></i>
                                    <span>WhatsApp Direct</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            `;
            
            plutoGridContainer.innerHTML += structuralCardHTML;
        });

        // Initialize and process visual icon vector matrix maps
        if (window.lucide) {
            window.lucide.createIcons();
        }
        
        console.log("Pluto Pipeline: Client template array compilation executed securely.");
        
        // Connect the layout filter listeners to the newly rendered DOM objects
        initializeLiveFilterMatrix();
    }

    // --- MODULE 4: SIDEBAR RUNTIME SORTING & FILTER SYSTEM ---
    function initializeLiveFilterMatrix() {
        if (filterButtons.length > 0) {
            filterButtons.forEach(buttonElement => {
                const recycledButton = buttonElement.cloneNode(true);
                buttonElement.parentNode.replaceChild(recycledButton, buttonElement);
                
                recycledButton.addEventListener("click", () => {
                    const activeProductCards = document.querySelectorAll(".product-card");
                    const currentActiveTabs = document.querySelectorAll(".filter-btn");
                    
                    currentActiveTabs.forEach(tab => tab.classList.remove("active"));
                    recycledButton.classList.add("active");
                    
                    const extractedFilterToken = recycledButton.getAttribute("data-filter");
                    
                    activeProductCards.forEach(cardObject => {
                        const productCategoryValue = cardObject.getAttribute("data-category");
                        
                        cardObject.style.opacity = "0";
                        cardObject.style.transform = "scale(0.95)";
                        cardObject.style.transition = "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)";
                        
                        setTimeout(() => {
                            if (extractedFilterToken === "all" || productCategoryValue === extractedFilterToken) {
                                cardObject.style.display = "flex";
                                setTimeout(() => {
                                    cardObject.style.opacity = "1";
                                    cardObject.style.transform = "scale(1)";
                                }, 30);
                            } else {
                                cardObject.style.display = "none";
                            }
                        }, 250);
                    });
                });
            });
        }
    }

    // --- MODULE 5: GLASSMORPHIC NAV BAR SCROLL TRACKER ---
    if (mainHeaderElement) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 40) {
                mainHeaderElement.classList.add("scrolled");
            } else {
                mainHeaderElement.classList.remove("scrolled");
            }
        });
    }

    // --- MODULE 6: CONCIERGE WIDGET COMPONENT INTERACTION OVERLAYS ---
    const floatingBubbleElement = document.getElementById("widgetBubble");
    const expandableOverlayElement = document.getElementById("widgetOverlay");
    const closeWidgetButton = document.getElementById("widgetClose");
    
    if (floatingBubbleElement && expandableOverlayElement && closeWidgetButton) {
        floatingBubbleElement.addEventListener("click", () => {
            expandableOverlayElement.classList.toggle("active");
            const visualPulseBadge = floatingBubbleElement.querySelector(".widget-badge-pulse");
            if (visualPulseBadge) {
                visualPulseBadge.style.display = "none";
            }
        });
        
        closeWidgetButton.addEventListener("click", (clickEvent) => {
            clickEvent.stopPropagation();
            expandableOverlayElement.classList.remove("active");
        });

        document.addEventListener("click", (clickEvent) => {
            const compositeWidgetContainer = document.getElementById("whatsappWidget");
            if (compositeWidgetContainer && !compositeWidgetContainer.contains(clickEvent.target)) {
                expandableOverlayElement.classList.remove("active");
            }
        });
    }

    // --- MODULE 7: ADMINISTRATIVE PASSCODE AUTHENTICATION GATE ---
    const adminTriggerButton = document.querySelector("#admin-update-trigger");
    if (adminTriggerButton) {
        adminTriggerButton.addEventListener("click", () => {
            const enteredAccessKey = prompt("Enter Administrative Verification Value to access Pluto Home Database:");
            
            if (enteredAccessKey === PLUTO_CONFIG.admin_passcode) {
                alert("Access Token Confirmed. Redirecting to Pluto Home Master Excel Cloud Architecture Matrix...");
                window.open(PLUTO_CONFIG.master_excel_url, "_blank");
            } else if (enteredAccessKey !== null) {
                alert("Authentication Failed: Invalid Authorization Value.");
                console.warn("Security Watchdog: Blocked unauthorized database configuration management attempt.");
            }
        });
    }

    // --- EXECUTE HARDWARE CHANNELS ON INITIALIZATION LOOP ---
    executeMasterDataPipeline();
});
