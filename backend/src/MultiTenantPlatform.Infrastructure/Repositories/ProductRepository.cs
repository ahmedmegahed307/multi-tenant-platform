using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.Models.Entities;

namespace MultiTenantPlatform.Infrastructure.Repositories
{
    public class ProductRepository : Repository<Product>, IProductRepository
    {
        private AppDbContext? AppDbContext => _context as AppDbContext;
        public ProductRepository(AppDbContext context) : base(context) { }
    }
}
