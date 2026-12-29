using AutoMapper;
using System.Linq.Expressions;
using MultiTenantPlatform.Application.IServices;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Application.DTOs;

namespace MultiTenantPlatform.Application.Services
{
    public class Service<TEntity, TDto> : IService<TEntity,TDto> where TEntity : class where TDto : EntityBaseDto?
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IGenericRepository<TEntity> _repository;
        private readonly IMapper _mapper;

        public Service(IUnitOfWork unitOfWork, IGenericRepository<TEntity> repository, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<TDto> AddAsync(TDto dto)
        {
            var entity = _mapper.Map<TEntity>(dto);

            //var properties = typeof(TEntity).GetProperties();
            //foreach (var property in properties)
            //{
            //    if (property.PropertyType == typeof(DateTime))
            //    {
            //        DateTime originalDate = (DateTime)property.GetValue(entity);
            //        if (originalDate.Kind == DateTimeKind.Local)
            //        {
            //            property.SetValue(entity, originalDate.ToUniversalTime());
            //        }
            //    }

            //    if (property.PropertyType == typeof(DateTime?))
            //    {
            //        var nullableDate = (DateTime?)property.GetValue(entity);
            //        if (nullableDate.HasValue && nullableDate.Value.Kind == DateTimeKind.Local)
            //        {
            //            property.SetValue(entity, nullableDate.Value.ToUniversalTime());
            //        }
            //    }
            //}

            await _repository.AddAsync(entity);
            await _unitOfWork.CommitAsync();
            return _mapper.Map<TDto>(entity);
        }

        public async Task<IEnumerable<TDto>> AddRangeAsync(IEnumerable<TDto> dtos)
        {
            var entities = dtos.Select(dto => _mapper.Map<TEntity>(dto)).ToList();

            //foreach (var entity in entities)
            //{
            //    var properties = typeof(TEntity).GetProperties();
            //    foreach (var property in properties)
            //    {
            //        if (property.PropertyType == typeof(DateTime))
            //        {
            //            DateTime originalDate = (DateTime)property.GetValue(entity);
            //            if (originalDate.Kind == DateTimeKind.Local)
            //            {
            //                property.SetValue(entity, originalDate.ToUniversalTime());
            //            }
            //        }

            //        if (property.PropertyType == typeof(DateTime?))
            //        {
            //            var nullableDate = (DateTime?)property.GetValue(entity);
            //            if (nullableDate.HasValue && nullableDate.Value.Kind == DateTimeKind.Local)
            //            {
            //                property.SetValue(entity, nullableDate.Value.ToUniversalTime());
            //            }
            //        }
            //    }
            //}
            await _repository.AddRangeAsync(entities);
            await _unitOfWork.CommitAsync();
            return entities.Select(entity => _mapper.Map<TDto>(entity));
        }

        public async Task<IEnumerable<TDto>> GetAllAsync(bool? isActive = null, int? companyId = null, string? includeProperties = null)
        {
            var entities = await _repository.GetAllAsync(isActive, companyId, includeProperties);
            return entities.Select(entity => _mapper.Map<TDto>(entity));
        }

        public async Task<(int, IReadOnlyList<TDto>)> GetAllPagedAsync(bool? isActive, int? companyId, string? includeProperties, int page, int size)
        {
            var (count, entities) = await _repository.GetAllPagedAsync(isActive, companyId, includeProperties, page, size);
            var dtos = entities.Select(entity => _mapper.Map<TDto>(entity)).ToList();
            return (count, dtos);
        }

        public async Task<TDto> GetByIdAsync(int id,  string? includeProperties = null, int? companyId = null)
        {
            var entity = await _repository.GetByIdAsync(id, includeProperties, companyId);
            return _mapper.Map<TDto>(entity);
        }

        public virtual void Remove(TDto dto)
        {
            var entity = _repository.GetByIdAsync(dto.Id).Result;
            _repository.Remove(entity);
            _unitOfWork.Commit();
        }

        public void Restore(TDto dto)
        {
            var entity = _repository.GetByIdAsync(dto.Id).Result;
            _repository.Restore(entity);
            _unitOfWork.Commit();
        }

        public void RemoveRange(IEnumerable<TEntity> entities)
        {
            _repository.RemoveRange(entities);
            _unitOfWork.Commit();
        }

        public async Task<TDto> SingleOrDefaultAsync(Expression<Func<TEntity, bool>> predicate)
        {
            var entity = await _repository.SingleOrDefaultAsync(predicate);
            return _mapper.Map<TDto>(entity);
        }

        public virtual async Task<TDto> Update(int id, TDto dto)
        {
            var entity = await _repository.GetByIdAsync(id);

            if (entity == null)
            {
                throw new Exception("Entity not found");
            }

            _mapper.Map(dto, entity);  

            _repository.Update(entity);  
            await _unitOfWork.CommitAsync();
            return _mapper.Map<TDto>(entity);
        }


        public async Task<IEnumerable<TDto>> Where(Expression<Func<TEntity, bool>> predicate)
        {
            var entities = await _repository.Where(predicate);
            return entities.Select(entity => _mapper.Map<TDto>(entity));
        }

        public async Task<IEnumerable<TDto>> WhereIncluding(Expression<Func<TEntity, bool>> predicate, params Expression<Func<TEntity, object>>[] includeProperties)
        {
            var entities = await _repository.WhereIncluding(predicate, includeProperties);
            return entities.Select(entity => _mapper.Map<TDto>(entity));
        }
    }
}
