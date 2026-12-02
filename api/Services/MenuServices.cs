using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos;
using api.Models;
using api.Repositories;

namespace api.Services
{
    public class MenuServices : IMenuServices
    {
        private readonly IMenuRepository _repository;
        public MenuServices(IMenuRepository repository)
        {
            _repository = repository;
        }

        public async Task<MenuResponseDto> CreateAsync(MenuCreateDto dto)
        {
            Menu menu = new Menu();
            menu.Name = dto.Name;
            menu.Category_Id = dto.Category_Id;

            Menu saved = await _repository.AddAsync(menu);
            return ToDto(saved);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            Menu? menu = await _repository.GetByIdAsync(id);
            if(menu is null)
            {
                return false;
            }
            await _repository.DeleteAsync(menu);
            return true;
        }

        public async Task<List<MenuResponseDto>> GetAllAsync()
        {
            List<Menu> menu = await _repository.GetAllAsync();
            return menu.Select(ToDto).ToList();
        }

        public async Task<MenuResponseDto?> GetByIdAsync(int id)
        {
            Menu? menu = await _repository.GetByIdAsync(id);

            if(menu is null)
            {
                return null;
            }
            return ToDto(menu);
        }

        public async Task<MenuResponseDto?> UpdateAsync(int id, MenuUpdateDto dto)
        {
            Menu? menu = await _repository.GetByIdAsync(id);
            if(menu is null)
            {
                return null;
            }

            menu.Name = dto.Name;
            menu.Category_Id = dto.Category_Id;

            menu.UpdatedAt = DateTime.UtcNow;

            await _repository.UpdateAsync(menu);
            return ToDto(menu);
        }

        //HELPER FUNCTION
        private static MenuResponseDto ToDto(Menu menu)
        {
            return new MenuResponseDto
            {
                Id = menu.Id,
                Name = menu.Name,
                Category_Id = menu.Category_Id
            };
        }
    }
}