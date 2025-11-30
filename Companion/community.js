// ============================================================================
// COMMUNITY.JS - All JavaScript for Community Pages (Firebase Integrated)
// ============================================================================

import { auth, db, collection, addDoc, getDocs, query, orderBy, serverTimestamp, onAuthStateChanged } from './firebase-config.js';

// ----------------------------------------------------------------------------
// 1. NAVIGATION FUNCTION (for community.html)
// ----------------------------------------------------------------------------
window.openPage = function (url) {
  window.location.href = url;
}

// ----------------------------------------------------------------------------
// 2. COMPLAINT BOX FUNCTIONALITY (for complaint_box.html)
// ----------------------------------------------------------------------------

// Form submission handler for complaint box
const complaintForm = document.getElementById("complaintForm");
if (complaintForm) {
  complaintForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const user = auth.currentUser;
    // Allow anonymous complaints, but track if user is logged in for record
    // If you want to enforce login for complaints, uncomment below:
    /*
    if (!user) {
        alert("Please login to submit a complaint.");
        window.location.href = 'login.html';
        return;
    }
    */

    const category = document.getElementById("category").value;
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const location = document.getElementById("location").value;
    const isAnonymous = document.getElementById("anonymous").checked;

    try {
      await addDoc(collection(db, "complaints"), {
        category,
        title,
        description,
        location,
        anonymous: isAnonymous,
        userId: user ? user.uid : "anonymous",
        studentId: (user && !isAnonymous) ? (user.displayName || "Student") : "Anonymous",
        status: "pending",
        createdAt: serverTimestamp(),
        date: new Date().toISOString() // Keep a string date for easier display if needed immediately
      });

      alert("Complaint submitted successfully! Thank you for your feedback.");
      this.reset();
      fetchComplaints(); // Refresh list

    } catch (error) {
      console.error("Error adding complaint: ", error);
      alert("Error submitting complaint. Please try again.");
    }
  });
}

// Fetch and Render complaints
async function fetchComplaints() {
  const complaintsList = document.getElementById("complaintsList");
  if (!complaintsList) return;

  complaintsList.innerHTML = '<p style="text-align:center;">Loading complaints...</p>';

  try {
    const q = query(collection(db, "complaints"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      complaintsList.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-inbox"></i>
          <p>No complaints submitted yet. Be the first to report an issue!</p>
        </div>
      `;
      return;
    }

    complaintsList.innerHTML = ''; // Clear loading message

    querySnapshot.forEach((doc) => {
      const complaint = doc.data();
      renderComplaintCard(complaint, complaintsList);
    });

  } catch (error) {
    console.error("Error fetching complaints:", error);
    complaintsList.innerHTML = '<p style="text-align:center; color:red;">Error loading complaints.</p>';
  }
}

function renderComplaintCard(complaint, container) {
  const categoryLabels = {
    infrastructure: "Infrastructure",
    administrative: "Administrative",
    academic: "Academic",
    other: "Other",
  };

  const statusLabels = {
    pending: "Pending",
    "in-progress": "In Progress",
    resolved: "Resolved",
  };

  const statusIcons = {
    pending: "fa-clock",
    "in-progress": "fa-spinner",
    resolved: "fa-check-circle",
  };

  const statusClasses = {
    pending: "status-pending",
    "in-progress": "status-in-progress",
    resolved: "status-resolved",
  };

  // Handle date (Firestore timestamp or ISO string)
  let dateObj = new Date();
  if (complaint.createdAt && complaint.createdAt.toDate) {
    dateObj = complaint.createdAt.toDate();
  } else if (complaint.date) {
    dateObj = new Date(complaint.date);
  }

  const formattedDate = dateObj.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const cardHTML = `
    <div class="complaint-card">
      <div class="complaint-card-header">
        <span class="complaint-category ${complaint.category}">
          ${categoryLabels[complaint.category] || complaint.category}
        </span>
        <span class="complaint-date">
          <i class="far fa-calendar"></i> ${formattedDate}
        </span>
      </div>
      <h3 class="complaint-title">${complaint.title}</h3>
      <p class="complaint-description">${complaint.description}</p>
      ${complaint.location
      ? `<p class="complaint-location">
              <i class="fas fa-map-marker-alt"></i> ${complaint.location}
            </p>`
      : ""
    }
      <div class="complaint-footer">
        <div class="complaint-status">
          <i class="fas ${statusIcons[complaint.status] || 'fa-question'}"></i>
          <span class="status-badge ${statusClasses[complaint.status] || ''}">
            ${statusLabels[complaint.status] || complaint.status}
          </span>
        </div>
        <span class="anonymous-badge">
          <i class="fas fa-${complaint.anonymous ? "user-secret" : "user"}"></i>
          ${complaint.anonymous ? "Anonymous" : (complaint.studentId || "Student")}
        </span>
      </div>
    </div>
  `;

  container.insertAdjacentHTML('beforeend', cardHTML);
}

// Initialize complaint box if on complaint page
if (document.getElementById("complaintsList")) {
  fetchComplaints();
}

// ----------------------------------------------------------------------------
// 3. LOST AND FOUND FUNCTIONALITY (for lost_and_found.html)
// ----------------------------------------------------------------------------

// Display items from Firestore
async function fetchLostFoundItems() {
  const itemGrid = document.getElementById("itemGrid");
  if (!itemGrid) return;

  itemGrid.innerHTML = '<p style="text-align:center; width:100%;">Loading items...</p>';

  try {
    const q = query(collection(db, "lost_found_items"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      itemGrid.innerHTML = '<p style="text-align:center; width:100%;">No items reported yet.</p>';
      return;
    }

    itemGrid.innerHTML = ''; // Clear loading message
    const items = []; // Store for modal access

    querySnapshot.forEach((doc) => {
      const item = doc.data();
      item.id = doc.id; // Store doc ID
      items.push(item);
      renderLostFoundCard(item, items.length - 1, itemGrid);
    });

    // Store items globally for modal access (simple approach)
    window.lostFoundItems = items;

  } catch (error) {
    console.error("Error fetching lost & found items:", error);
    itemGrid.innerHTML = '<p style="text-align:center; width:100%; color:red;">Error loading items.</p>';
  }
}

function renderLostFoundCard(item, index, container) {
  const itemCard = document.createElement("div");
  itemCard.className = `item-card ${item.type}`;
  itemCard.setAttribute("data-index", index);

  const iconClass = item.icon || (item.type === "lost" ? "fa-search" : "fa-hand-holding");

  itemCard.innerHTML = `
      <div class="item-image-placeholder">
        <i class="fas ${iconClass}"></i>
      </div>
      <div class="item-details">
        <span class="item-badge ${item.type}">${item.type.toUpperCase()}</span>
        <h3>${item.item}</h3>
        <p>${item.description ? item.description.substring(0, 80) + (item.description.length > 80 ? '...' : '') : 'No description'}</p>
        <div class="item-location">
          <i class="fas fa-map-marker-alt"></i> ${item.location || "Not specified"}
        </div>
      </div>
    `;

  itemCard.addEventListener("click", () => openItemModal(index));
  container.appendChild(itemCard);
}

// Open item detail modal
function openItemModal(index) {
  const item = window.lostFoundItems[index];
  const modal = document.getElementById("itemDetailModal");
  if (!modal || !item) return;

  document.getElementById("modalBadge").textContent = item.type.toUpperCase();
  document.getElementById("modalBadge").className = `modal-badge ${item.type}`;
  document.getElementById("modalItemName").textContent = item.item;
  document.getElementById("modalDescription").textContent = item.description;
  document.getElementById("modalLocation").textContent = item.location || "Not specified";

  // Handle date
  let dateStr = "Not specified";
  if (item.createdAt && item.createdAt.toDate) {
    dateStr = item.createdAt.toDate().toLocaleDateString();
  } else if (item.date) {
    dateStr = item.date;
  }
  document.getElementById("modalDate").textContent = dateStr;

  document.getElementById("modalReporter").textContent = item.reporterName || "Anonymous";

  const iconClass = item.icon || (item.type === "lost" ? "fa-search" : "fa-hand-holding");
  document.querySelector(".modal-image-placeholder i").className = `fas ${iconClass}`;

  modal.classList.add("active");
}

// Close modal
window.closeModal = function (modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
  }
}

// Initialize lost and found page
if (document.getElementById("itemGrid")) {
  fetchLostFoundItems();

  // Close modal when clicking outside or on close button
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      closeModal("itemDetailModal");
    });
  }

  const itemDetailModal = document.getElementById("itemDetailModal");
  if (itemDetailModal) {
    itemDetailModal.addEventListener("click", (e) => {
      if (e.target.id === "itemDetailModal") {
        closeModal("itemDetailModal");
      }
    });
  }

  // Open form modals
  const openLostBtn = document.getElementById("openLostBtn");
  if (openLostBtn) {
    openLostBtn.addEventListener("click", () => {
      if (!auth.currentUser) {
        alert("Please login to report a lost item.");
        window.location.href = 'login.html';
        return;
      }
      document.getElementById("lostFormModal").classList.add("active");
    });
  }

  const openFoundBtn = document.getElementById("openFoundBtn");
  if (openFoundBtn) {
    openFoundBtn.addEventListener("click", () => {
      if (!auth.currentUser) {
        alert("Please login to report a found item.");
        window.location.href = 'login.html';
        return;
      }
      document.getElementById("foundFormModal").classList.add("active");
    });
  }

  // Close form modals when clicking outside
  const lostFormModal = document.getElementById("lostFormModal");
  if (lostFormModal) {
    lostFormModal.addEventListener("click", (e) => {
      if (e.target.id === "lostFormModal") {
        closeModal("lostFormModal");
      }
    });
  }

  const foundFormModal = document.getElementById("foundFormModal");
  if (foundFormModal) {
    foundFormModal.addEventListener("click", (e) => {
      if (e.target.id === "foundFormModal") {
        closeModal("foundFormModal");
      }
    });
  }
}

// Handle form submission for lost and found
window.handleSubmit = async function (event, type) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const user = auth.currentUser;

  if (!user) {
    alert("You must be logged in.");
    return;
  }

  const icons = {
    "Student ID Card": "fa-id-card",
    "Lab Manual": "fa-book",
    "Water Bottle": "fa-tint",
    "Backpack": "fa-backpack",
    "Calculator": "fa-calculator",
    "Keys": "fa-key"
  };

  const itemName = formData.get("item");
  const iconClass = icons[itemName] || (type === "lost" ? "fa-search" : "fa-hand-holding");

  try {
    await addDoc(collection(db, "lost_found_items"), {
      type: type,
      item: itemName,
      description: formData.get("description"),
      location: formData.get("location") || "Not specified",
      date: formData.get("date") || new Date().toISOString().split("T")[0],
      contact: formData.get("contact"),
      reporterId: user.uid,
      reporterName: user.displayName || "Anonymous",
      icon: iconClass,
      createdAt: serverTimestamp()
    });

    alert(`${type === "lost" ? "Lost" : "Found"} item report submitted successfully!`);
    closeModal(`${type}FormModal`);
    form.reset();
    fetchLostFoundItems(); // Refresh grid

  } catch (error) {
    console.error("Error submitting report:", error);
    alert("Error submitting report. Please try again.");
  }
}
