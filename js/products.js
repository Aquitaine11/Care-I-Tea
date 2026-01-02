const modal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");

function openModal(product) {
  let content = "";

  if (product === "earl") {
    content = `
      <h2>Earl Grey</h2>

      <h4>Ingredients</h4>
      <p>Earl Grey Tea Leaves • Stevia • Ascorbic Acid • Maltodextrin</p>

      <h4>Benefits</h4>
      <p>
        Provides an energizing effect, improves mental focus and alertness,
        and delivers antioxidants that support overall wellness.
      </p>

      <h4>How to use</h4>
      <ul>
        <li>Prepare one cup of hot or cold water.</li>
        <li>2 teaspoons for a lighter taste (≈ 5 grams)</li>
        <li>3 teaspoons for a stronger taste (≈ 8 grams)</li>
        <li>Add the powder into the cup of water.</li>
        <li>Stir well until fully dissolved.</li>
        <li>Enjoy your Care-I Tea anytime.</li>
      </ul>
    `;
  }

  if (product === "green") {
    content = `
      <h2>Green Tea</h2>
      
      <h4>Ingredients</h4>
      <p>Green Tea Leaves • Stevia • Ascorbic Acid • Maltodextrin </p>

      <h4>Benefits</h4>
      <p>
        Supports weight management, boosts metabolism, enhances brain function, 
        and helps reduce the risk of heart disease
      </p>

      <h4>How to use</h4>
      <ul>
        <li>Prepare one cup of hot or cold water.</li>
        <li>2 teaspoons for a lighter taste (≈ 5 grams)</li>
        <li>3 teaspoons for a stronger taste (≈ 8 grams)</li>
        <li>Add the powder into the cup of water.</li>
        <li>Stir well until the powder is fully dissolved.</li>
        <li>Enjoy your Care-I Tea anytime.</li>
      </ul>
    `;
  }

  if (product === "blue") {
    content = `
      <h2>Blue Ternate</h2>
      
      <h4>Ingredients</h4>
      <p>Ternate Tea Leaves • Stevia • Ascorbic Acid • Maltodextrin</p>

      <h4>Benefits</h4>
      <p>
        Rich in antioxidants that support brain health and skin vitality, promotes relaxation, 
        and offers an engaging sensory experience.
      </p>

      <h4>How to use</h4>
      <ul>
        <li>Prepare one cup of hot or cold water.</li>
        <li>2 teaspoons for a lighter taste (≈ 5 grams)</li>
        <li>3 teaspoons for a stronger taste (≈ 8 grams)</li>
        <li>Add the powder into the cup of water.</li>
        <li>Stir well until the powder is fully dissolved.</li>
        <li>Enjoy your Care-I Tea anytime.</li>
      </ul>
    `;
  }

  if (product === "chamomile") {
    content = `
      <h2>Chamomile</h2>
      
      <h4>Ingredients</h4>
      <p>Chamomile Tea Leaves • Stevia • Ascorbic Acid • Maltodextrin</p>

      <h4>Benefits</h4>
      <p>
        Promotes relaxation and stress relief, helps improve sleep quality, 
        and soothes digestive discomfort, making it ideal for calming routines.
      </p>

      <h4>How to use</h4>
      <ul>
        <li>Prepare one cup of hot or cold water.</li>
        <li>2 teaspoons for a lighter taste (≈ 5 grams)</li>
        <li>3 teaspoons for a stronger taste (≈ 8 grams)</li>
        <li>Add the powder into the cup of water.</li>
        <li>Stir well until the powder is fully dissolved.</li>
        <li>Enjoy your Care-I Tea anytime.</li>
    `;
  }

  modalBody.innerHTML = content;
  modal.classList.add("active");
}

function closeModal() {
  modal.classList.remove("active");
}
