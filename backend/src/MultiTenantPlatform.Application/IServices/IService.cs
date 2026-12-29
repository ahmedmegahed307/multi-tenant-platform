using System.Linq.Expressions;

public interface IService<TEntity, TDto> where TEntity : class where TDto : class?
{
    Task<TDto> AddAsync(TDto dto);
    Task<IEnumerable<TDto>> AddRangeAsync(IEnumerable<TDto> dtos);
    Task<IEnumerable<TDto>> GetAllAsync(bool? isActive = null, int? companyId = null, string? includeProperties = null);
    Task<(int, IReadOnlyList<TDto>)> GetAllPagedAsync(bool? isActive, int? companyId, string? includeProperties, int page, int size);
    Task<TDto> GetByIdAsync(int id,  string? includeProperties = null, int? companyId = null);
    void Remove(TDto dto);
    void Restore(TDto dto);
    void RemoveRange(IEnumerable<TEntity> entities);
    Task<TDto> SingleOrDefaultAsync(Expression<Func<TEntity, bool>> predicate);
    Task<TDto> Update(int id, TDto dto);
    Task<IEnumerable<TDto>> Where(Expression<Func<TEntity, bool>> predicate);
    Task<IEnumerable<TDto>> WhereIncluding(Expression<Func<TEntity, bool>> predicate, params Expression<Func<TEntity, object>>[] includeProperties);
}
