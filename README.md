# Payment Gateway Delivery Pipeline Demo

Interactive prototype for a payment gateway modernization demo. The main runnable UI is:

```text
frontend/greenfield-designer-prototype.html
```

## Run Locally

```powershell
cd frontend
python -m http.server 3000 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:3000/greenfield-designer-prototype.html
```

## Demo Coverage

The prototype shows a layered delivery pipeline from business intent through generation and validation, including:

- Business intent and requirements
- Domain model, business rules, workflow, APIs, and events
- Canonical IR
- Knowledge graph and traceability
- Solution generation with PMODEL preview
- Generated ClearPath mapping

