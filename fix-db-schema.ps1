# Fix pending_orders table schema
$env:PGPASSWORD = "plum1234"
psql -U postgres -d GP_Promo -f "db/fix-pending-orders.sql"

Write-Host "Database schema updated. Please restart your dev server." -ForegroundColor Green
