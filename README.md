# AquaSentinel AI

**Predict. Protect. Prepare.**

AquaSentinel AI is an urban flood intelligence project initially focused on Bengaluru, Karnataka.

## Frontend

The frontend uses React, TypeScript and Vite, with a light editorial visual direction inspired by clean civic-information interfaces.

### Current experience

- Sticky top navigation with AquaSentinel AI branding
- Light/dark theme switch
- Responsive hero section with an illustrative flood-landscape visual and carousel controls
- Bengaluru route-planner presentation with a clearly labelled illustrative map
- Forecast and destination-risk placeholders
- Expandable flood-safety guidance
- About section and footer
- Emergency guidance modal with the India emergency number 112

### Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Integration status

The current interface is a frontend prototype. The map is illustrative; the weather, inventory, incident, route and ML prediction services are not connected in this branch. Placeholder content is labelled and must not be used as a live flood warning or route-safety assessment.

## Planned next steps

- Connect the Bengaluru service-area and flood-vulnerability inventory APIs
- Add real interactive map layers and source attribution
- Connect weather forecast data
- Connect route comparison and destination assessment
- Add verified incident reporting and alert workflows
- Integrate a validated ML prediction service


## Backend

The backend is a separate FastAPI service in `backend/`. It is being rebuilt independently for the Bengaluru-first product.

### Start the API locally

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- API docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/v1/health
- Backend setup and architecture: [backend/README.md](backend/README.md)

The current backend commit provides configuration and a health endpoint only. Weather, GIS, inventory, routing, database and ML services are planned and are not yet connected.
