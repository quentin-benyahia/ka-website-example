// Footer Component for Kaus-Australis
// Usage: Include this script in each page and it will automatically generate the footer

function generateFooter() {
  const footerHTML = `
        <footer class="bg-black/90 border-t border-purple-900/30 py-12">
            <div class="container mx-auto px-4">
                <div class="grid md:grid-cols-3 gap-8">
                    <div>
                        <div class="flex items-center space-x-2 mb-4">
                            <i class="fas fa-star text-purple-400 text-2xl"></i>
                            <span class="text-xl font-bold">KAUS-AUSTRALIS</span>
                        </div>
                        <p class="text-gray-400 mb-4">
                            Association d'astronomie basée à Thorens-Glières & Publier
                        </p>
                        <div class="flex space-x-4">
                            <a href="#" class="text-gray-400 hover:text-purple-400 transition-colors">
                                <i class="fab fa-facebook text-xl"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-purple-400 transition-colors">
                                <i class="fab fa-instagram text-xl"></i>
                            </a>
                            <a href="#" class="text-gray-400 hover:text-purple-400 transition-colors">
                                <i class="fab fa-youtube text-xl"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-purple-300">Liens rapides</h4>
                        <ul class="space-y-2">
                            <li><a href="activites.html" class="text-gray-400 hover:text-white transition-colors">Nos activités</a></li>
                            <li><a href="formations.html" class="text-gray-400 hover:text-white transition-colors">Formations AFA</a></li>
                            <li><a href="astrophoto.html" class="text-gray-400 hover:text-white transition-colors">Astrophotographie</a></li>
                            <li><a href="agenda.html" class="text-gray-400 hover:text-white transition-colors">Agenda</a></li>
                            <li><a href="info.html" class="text-gray-400 hover:text-white transition-colors">Infos</a></li>
                            <li><a href="contact.html" class="text-gray-400 hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-purple-300">Contact</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><i class="fas fa-envelope mr-2"></i> contact@kaus-australis.fr</li>
                            <li><i class="fas fa-phone mr-2"></i> +33 (0)4 XX XX XX XX</li>
                            <li><i class="fas fa-map-marker-alt mr-2"></i> Thorens-Glières & Publier</li>
                        </ul>
                    </div>
                </div>
                
                <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2024 Kaus-Australis. Tous droits réservés.</p>
                    <p class="mt-2 text-sm">Photo de fond: NGC2237 par Fabien</p>
                </div>
            </div>
        </footer>
    `;

  // Insert footer at the end of body (before existing scripts)
  const scripts = document.querySelectorAll("script");
  const lastScript = scripts[scripts.length - 1];
  if (lastScript) {
    lastScript.insertAdjacentHTML("beforebegin", footerHTML);
  } else {
    document.body.insertAdjacentHTML("beforeend", footerHTML);
  }
}

// Initialize footer when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  generateFooter();
});
