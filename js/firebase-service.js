/**
 * EDUCSTARS — Service de Synchronisation Temps Réel (Firebase Firestore & BroadcastChannel)
 * Permet à TOUS les visiteurs de voir les collèges inscrits en temps réel sur n'importe quel appareil.
 */

class CollegeRealtimeService {
  constructor() {
    this.isFirebaseReady = false;
    this.db = null;
    this.listeners = [];
    this.localKey = 'educstars_realtime_colleges';
    this.broadcastChannel = null;

    // Support de la synchronisation locale multi-onglets (BroadcastChannel)
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.broadcastChannel = new BroadcastChannel('educstars_colleges_sync');
        this.broadcastChannel.onmessage = (event) => {
          if (event.data && event.data.type === 'COLLEGES_UPDATED') {
            this.notifyListeners(event.data.colleges);
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel non supporté ou bloqué:', e);
      }
    }

    this.init();
  }

  init() {
    // 1. Initialisation Firebase si configuré
    const cfg = window.FIREBASE_CONFIG;
    const hasValidKey = cfg && cfg.apiKey && !cfg.apiKey.includes('VOTRE_CLE');

    if (typeof firebase !== 'undefined' && hasValidKey) {
      try {
        if (!firebase.apps.length) {
          firebase.initializeApp(cfg);
        }
        this.db = firebase.firestore();
        this.isFirebaseReady = true;
        console.log('✅ Firebase Firestore connecté en temps réel pour EDUCSTARS.');
      } catch (err) {
        console.warn('Erreur initialisation Firebase, passage en mode résilient local:', err);
      }
    } else {
      console.log('ℹ️ Firebase en mode démonstration locale / BroadcastChannel (renseignez firebase-config.js pour le cloud multi-appareils).');
    }
  }

  getDefaultColleges() {
    return [];
  }

  // Filtrer les anciens collèges fictifs pour ne laisser place qu'aux vrais collèges enregistrés
  isMockCollege(college) {
    if (!college) return true;
    const mockIds = ["aupiais", "sainte_rita", "gbegamey", "notre_dame", "godomey", "rose", "parakou_1"];
    const mockNames = [
      "collège catholique père aupiais",
      "père aupiais",
      "ceg sainte rita",
      "ceg gbégamey",
      "collège notre dame des apôtres",
      "ceg godomey",
      "complexe scolaire la rose",
      "lycée mathieu bouké",
      "nouveau collège"
    ];
    if (mockIds.includes(college.id)) return true;
    const lower = (college.name || "").toLowerCase().trim();
    return mockNames.some(m => lower === m);
  }

  getLocalColleges() {
    try {
      const raw = localStorage.getItem(this.localKey);
      if (raw) {
        const stored = JSON.parse(raw);
        if (Array.isArray(stored)) {
          const cleaned = stored.filter(c => !this.isMockCollege(c));
          if (cleaned.length !== stored.length) {
            this.saveLocalColleges(cleaned);
          }
          return cleaned;
        }
      }
    } catch (e) {
      console.error('Erreur lecture localStorage collèges:', e);
    }
    return [];
  }

  /**
   * Vider complètement les collèges locaux
   */
  clearAllColleges() {
    localStorage.removeItem(this.localKey);
    if (this.broadcastChannel) {
      this.broadcastChannel.postMessage({ type: 'COLLEGES_UPDATED', colleges: [] });
    }
    this.notifyListeners([]);
  }

  saveLocalColleges(colleges) {
    try {
      localStorage.setItem(this.localKey, JSON.stringify(colleges));
      if (this.broadcastChannel) {
        this.broadcastChannel.postMessage({ type: 'COLLEGES_UPDATED', colleges });
      }
    } catch (e) {
      console.error('Erreur écriture localStorage collèges:', e);
    }
  }

  /**
   * S'abonner aux changements de collèges en direct (Temps Réel)
   * @param {Function} callback Fonction appelée avec la liste mise à jour à chaque changement
   */
  subscribe(callback) {
    if (typeof callback !== 'function') return () => {};
    this.listeners.push(callback);

    // Envoi immédiat des données locales pour affichage sans latence
    const currentLocal = this.getLocalColleges();
    callback(currentLocal);

    // Si Firebase Firestore est actif, on écoute la collection en continu
    if (this.isFirebaseReady && this.db) {
      const unsubscribe = this.db.collection('colleges')
        .onSnapshot((snapshot) => {
          const cloudColleges = [];
          snapshot.forEach((doc) => {
            const data = doc.data();
            const college = { id: doc.id, firestoreId: doc.id, ...data };
            if (!this.isMockCollege(college)) {
              cloudColleges.push(college);
            }
          });

          this.saveLocalColleges(cloudColleges);
          this.notifyListeners(cloudColleges);
        }, (error) => {
          console.warn('Erreur écoute Firestore en temps réel:', error);
        });

      return () => {
        unsubscribe();
        this.listeners = this.listeners.filter(cb => cb !== callback);
      };
    }
        unsubscribe();
        this.listeners = this.listeners.filter(cb => cb !== callback);
      };
    }

    // Retourne la fonction de désabonnement
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  notifyListeners(colleges) {
    this.listeners.forEach(cb => {
      try {
        cb(colleges);
      } catch (err) {
        console.error('Erreur dans callback listener collège:', err);
      }
    });
  }

  /**
   * Enregistrer un nouvel établissement scolaire (soumis via inscription.html ou admin.html)
   * @param {Object} collegeData
   * @returns {Promise<Object>} Le collège créé
   */
  async registerCollege(collegeData) {
    const newCollege = {
      id: 'col-' + Date.now(),
      name: collegeData.name || "Nouveau Collège",
      city: collegeData.city || "Cotonou",
      department: collegeData.department || "Littoral",
      type: collegeData.type || "Collège",
      status: collegeData.status || "approved", // "pending" ou "approved"
      responsible: collegeData.responsible || "",
      phone: collegeData.phone || "",
      email: collegeData.email || "",
      disciplines: collegeData.disciplines || ["Football"],
      participantsCount: parseInt(collegeData.participantsCount, 10) || 30,
      points: parseInt(collegeData.points, 10) || 500, // Points de bienvenue
      logo: collegeData.logo || "🏛️",
      createdAt: new Date().toISOString(),
      isNew: true
    };

    // 1. Sauvegarde locale immédiate + diffusion aux autres onglets
    const list = this.getLocalColleges();
    list.unshift(newCollege);
    this.saveLocalColleges(list);
    this.notifyListeners(list);

    // 2. Sauvegarde Cloud Firestore si actif
    if (this.isFirebaseReady && this.db) {
      try {
        const docRef = await this.db.collection('colleges').add(newCollege);
        newCollege.firestoreId = docRef.id;
        console.log('✅ Collège enregistré sur Firebase Firestore avec ID:', docRef.id);
      } catch (err) {
        console.error('Erreur enregistrement Firestore:', err);
      }
    }

    return newCollege;
  }

  /**
   * Mettre à jour un collège (points, statut, rang)
   */
  async updateCollege(collegeId, updateData) {
    const list = this.getLocalColleges();
    const idx = list.findIndex(c => c.id === collegeId || c.firestoreId === collegeId);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updateData, updatedAt: new Date().toISOString() };
      this.saveLocalColleges(list);
      this.notifyListeners(list);
    }

    if (this.isFirebaseReady && this.db) {
      try {
        const targetId = list[idx]?.firestoreId || collegeId;
        await this.db.collection('colleges').doc(targetId).update(updateData);
      } catch (err) {
        console.error('Erreur mise à jour Firestore:', err);
      }
    }
  }

  /**
   * Supprimer un collège
   */
  async deleteCollege(collegeId) {
    let list = this.getLocalColleges();
    const target = list.find(c => c.id === collegeId || c.firestoreId === collegeId);
    list = list.filter(c => c.id !== collegeId && c.firestoreId !== collegeId);
    this.saveLocalColleges(list);
    this.notifyListeners(list);

    if (this.isFirebaseReady && this.db && target && target.firestoreId) {
      try {
        await this.db.collection('colleges').doc(target.firestoreId).delete();
      } catch (err) {
        console.error('Erreur suppression Firestore:', err);
      }
    }
  }
}

// Instance singleton accessible globalement
window.educstarsRealtime = new CollegeRealtimeService();
