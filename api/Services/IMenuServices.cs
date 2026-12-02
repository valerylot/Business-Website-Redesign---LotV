using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos;

namespace api.Services
{
    public interface IMenuServices
    {
        Task<List<MenuResponseDto>> GetAllAsync();
        Task<MenuResponseDto?> GetByIdAsync(int id);
        Task<MenuResponseDto> CreateAsync(MenuCreateDto dto);
        Task<MenuResponseDto?> UpdateAsync(int id, MenuUpdateDto dto);
        Task<bool> DeleteAsync(int id);
    }
}