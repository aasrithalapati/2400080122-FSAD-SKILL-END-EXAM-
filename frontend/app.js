const projectForm = document.getElementById('projectForm');
const lookupForm = document.getElementById('lookupForm');
const insertResult = document.getElementById('insertResult');
const viewResult = document.getElementById('viewResult');
const apiBase = 'http://localhost:8080/api/projects';

projectForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    insertResult.textContent = 'Saving project...';

    const formData = new FormData(projectForm);
    const project = {
        name: formData.get('name'),
        description: formData.get('description'),
        date: formData.get('date'),
        status: formData.get('status'),
        client: formData.get('client'),
        budget: parseFloat(formData.get('budget')) || 0,
    };

    try {
        const response = await fetch(apiBase, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project),
        });

        if (!response.ok) {
            throw new Error('Failed to save project');
        }

        const savedProject = await response.json();
        insertResult.innerHTML = `
            <div class="project-card">
                <p><strong>Inserted ID:</strong> ${savedProject.id}</p>
                <p><strong>Name:</strong> ${savedProject.name}</p>
                <p><strong>Status:</strong> ${savedProject.status}</p>
                <p><strong>Client:</strong> ${savedProject.client}</p>
            </div>
        `;
        projectForm.reset();
    } catch (error) {
        insertResult.innerHTML = `<p>Error: ${error.message}</p>`;
    }
});

lookupForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    viewResult.textContent = 'Loading project...';

    const lookupId = parseInt(document.getElementById('lookupId').value, 10);

    try {
        const response = await fetch(`${apiBase}/${lookupId}`);
        if (response.status === 404) {
            viewResult.innerHTML = '<p>No project found for the given ID.</p>';
            return;
        }

        if (!response.ok) {
            throw new Error('Failed to load project');
        }

        const project = await response.json();
        viewResult.innerHTML = `
            <div class="project-card">
                <p><strong>ID:</strong> ${project.id}</p>
                <p><strong>Name:</strong> ${project.name}</p>
                <p><strong>Description:</strong> ${project.description}</p>
                <p><strong>Date:</strong> ${project.date}</p>
                <p><strong>Status:</strong> ${project.status}</p>
                <p><strong>Client:</strong> ${project.client}</p>
                <p><strong>Budget:</strong> $${project.budget.toFixed(2)}</p>
            </div>
        `;
    } catch (error) {
        viewResult.innerHTML = `<p>Error: ${error.message}</p>`;
    }
});
