namespace MultiTenantPlatform.Application.DTOs;

public class PagedListResponse<TEntity> where TEntity : class
{
    public int Count { get; set; }
    public int Page { get; set; }
    public int Size { get; set; }
    public IEnumerable<TEntity> ListItems { get; set; } = Array.Empty<TEntity>();

    public bool NextPage =>
        Page == 1 ? Count > ListItems.LongCount() || false & ListItems.LongCount() == Size : Size * (Page - 1) + ListItems.LongCount() < Count;

    public bool PrevPage => Page > 1;
}