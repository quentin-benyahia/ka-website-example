// Navbar Component for Kaus-Australis
// Usage: Include this script in each page and call generateNavbar('current-page')

function generateNavbar(currentPage = "") {
  const navbarHTML = `
        <nav class="fixed top-0 w-full bg-black/80 backdrop-blur-sm z-50 border-b border-purple-900/30">
            <div class="container mx-auto px-4 py-3">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="text-2xl font-bold text-purple-400">🌟</div>
                        <h1 class="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                            KAUS-AUSTRALIS
                        </h1>
                    </div>

                    <!-- Mobile menu button -->
                    <button id="mobile-menu-btn" class="md:hidden text-white p-2">
                        <i class="fas fa-bars"></i>
                    </button>

                    <!-- Desktop menu -->
                    <ul class="hidden md:flex space-x-6">
                        <li>
                            <a href="index.html" class="nav-link ${
                              currentPage === "index" ? "active" : ""
                            }">Accueil</a>
                        </li>
                        <li>
                            <a href="activites.html" class="nav-link ${
                              currentPage === "activites" ? "active" : ""
                            }">Activités</a>
                        </li>
                        <li>
                            <a href="info.html" class="nav-link ${
                              currentPage === "info" ? "active" : ""
                            }">Info K-A</a>
                        </li>
                        <li>
                            <a href="formations.html" class="nav-link ${
                              currentPage === "formations" ? "active" : ""
                            }">Catalogue de formation</a>
                        </li>
                        <li>
                            <a href="resultats.html" class="nav-link ${
                              currentPage === "resultats" ? "active" : ""
                            }">Résultats 1ère étoile</a>
                        </li>
                        <li>
                            <a href="agenda.html" class="nav-link ${
                              currentPage === "agenda" ? "active" : ""
                            }">Agenda de l'univers</a>
                        </li>
                        <li>
                            <a href="astrophoto.html" class="nav-link ${
                              currentPage === "astrophoto" ? "active" : ""
                            }">Astrophotographie</a>
                        </li>
                        <li>
                            <a href="sites.html" class="nav-link ${
                              currentPage === "sites" ? "active" : ""
                            }">Sites recommandés</a>
                        </li>
                        <li>
                            <a href="adhesion.html" class="nav-link ${
                              currentPage === "adhesion" ? "active" : ""
                            }">Adhésion & groupes</a>
                        </li>
                        <li>
                            <a href="contact.html" class="nav-link ${
                              currentPage === "contact" ? "active" : ""
                            }">Contact et don</a>
                        </li>
                        <li>
                            <a href="about.html" class="nav-link ${
                              currentPage === "about" ? "active" : ""
                            }">À propos</a>
                        </li>
                        <li>
                            <a href="documentation.html" class="nav-link ${
                              currentPage === "documentation" ? "active" : ""
                            }">Documentation</a>
                        </li>
                    </ul>
                </div>

                <!-- Mobile menu -->
                <div id="mobile-menu" class="md:hidden hidden mt-4 pb-4">
                    <ul class="space-y-2">
                        <li>
                            <a href="index.html" class="block nav-link ${
                              currentPage === "index" ? "active" : ""
                            }">Accueil</a>
                        </li>
                        <li>
                            <a href="activites.html" class="block nav-link ${
                              currentPage === "activites" ? "active" : ""
                            }">Activités</a>
                        </li>
                        <li>
                            <a href="info.html" class="block nav-link ${
                              currentPage === "info" ? "active" : ""
                            }">Info K-A</a>
                        </li>
                        <li>
                            <a href="formations.html" class="block nav-link ${
                              currentPage === "formations" ? "active" : ""
                            }">Catalogue de formation</a>
                        </li>
                        <li>
                            <a href="resultats.html" class="block nav-link ${
                              currentPage === "resultats" ? "active" : ""
                            }">Résultats 1ère étoile</a>
                        </li>
                        <li>
                            <a href="agenda.html" class="block nav-link ${
                              currentPage === "agenda" ? "active" : ""
                            }">Agenda de l'univers</a>
                        </li>
                        <li>
                            <a href="astrophoto.html" class="block nav-link ${
                              currentPage === "astrophoto" ? "active" : ""
                            }">Astrophotographie</a>
                        </li>
                        <li>
                            <a href="sites.html" class="block nav-link ${
                              currentPage === "sites" ? "active" : ""
                            }">Sites recommandés</a>
                        </li>
                        <li>
                            <a href="adhesion.html" class="block nav-link ${
                              currentPage === "adhesion" ? "active" : ""
                            }">Adhésion & groupes</a>
                        </li>
                        <li>
                            <a href="contact.html" class="block nav-link ${
                              currentPage === "contact" ? "active" : ""
                            }">Contact et don</a>
                        </li>
                        <li>
                            <a href="about.html" class="block nav-link ${
                              currentPage === "about" ? "active" : ""
                            }">À propos</a>
                        </li>
                        <li>
                            <a href="documentation.html" class="block nav-link ${
                              currentPage === "documentation" ? "active" : ""
                            }">Documentation</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;

  // Insert navbar at the beginning of body
  document.body.insertAdjacentHTML("afterbegin", navbarHTML);
}

// Auto-detect current page based on filename
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.split("/").pop().replace(".html", "");
  return page === "" || page === "index" ? "index" : page;
}

// Initialize navbar when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  const currentPage = getCurrentPage();
  generateNavbar(currentPage);
});
