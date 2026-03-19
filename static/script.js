document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('prediction-form');
    const submitBtn = document.getElementById('submit-btn');
    const resultContainer = document.getElementById('result-container');
    const priceResult = document.getElementById('price-result');
    const resetBtn = document.getElementById('reset-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state by adding the 'loading' class
        submitBtn.classList.add('loading');
        
        // Ensure result container is hidden
        resultContainer.classList.add('hidden');
        
        // Parse the input data into the expected types
        const formData = new FormData(form);
        const data = {
            GrLivArea: parseFloat(formData.get('GrLivArea')),
            BedroomAbvGr: parseInt(formData.get('BedroomAbvGr'), 10),
            FullBath: parseInt(formData.get('FullBath'), 10),
            YearBuilt: parseInt(formData.get('YearBuilt'), 10)
        };
        
        try {
            // Because the frontend is served via FastAPI, the API is hosted on the same origin.
            const apiUrl = window.location.origin + '/predict';
            
            // Execute the POST request to our FastAPI backend
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const result = await response.json();
            
            // Format the predicted price clearly
            const formattedPrice = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            }).format(result.predicted_price);
            
            // Simulate processing time for UX effect
            setTimeout(() => {
                priceResult.textContent = formattedPrice;
                
                // Hide the form, show the result container
                form.classList.add('hidden');
                resultContainer.classList.remove('hidden');
                
                // Remove loading state from submit button
                submitBtn.classList.remove('loading');
            }, 600);
            
        } catch (error) {
            console.error('Error during prediction:', error);
            alert('Oh no! Something went wrong getting the prediction. Please try again.');
            submitBtn.classList.remove('loading');
        }
    });

    // Handle Reset action
    resetBtn.addEventListener('click', () => {
        // Reset the form
        form.reset();
        
        // Hide result, show form
        resultContainer.classList.add('hidden');
        form.classList.remove('hidden');
    });
});
