using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos;
using api.Models;
using api.Repositories;

namespace api.Services
{
    public class RestaurantServices : IRestaurantServices
    {

        private readonly IRestaurantRepository _repository;

        public RestaurantServices(IRestaurantRepository repository)
        {
            _repository = repository;
        }
        public async Task<RestaurantResponseDto> CreateAsync(RestaurantCreateDto dto)
        {
            Restaurant rest = new Restaurant();
            rest.Name = dto.Name;
            rest.Tagline = dto.Tagline;
            rest.ContactLink = dto.ContactLink;
            rest.Description = dto.Description;
            rest.Hours = dto.Hours;
            rest.Days = dto.Days;
            rest.Phone = dto.Phone;
            rest.Address = dto.Address;
            rest.FooterTagline = dto.FooterTagline;

            Restaurant saved = await _repository.AddAsync(rest);
            return ToDto(saved);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            Restaurant? rest = await _repository.GetByIdAsync(id);
            if(rest is null)
            {
                return false;
            }
            await _repository.DeleteAsync(rest);
            return true;
        }

        public async Task<List<RestaurantResponseDto>> GetAllAsync()
        {
            List<Restaurant> rest = await _repository.GetAllAsync();
            return rest.Select(ToDto).ToList();
        }

        public async Task<RestaurantResponseDto?> GetByIdAsync(int id)
        {
             Restaurant? rest = await _repository.GetByIdAsync(id);

            if(rest is null)
            {
                return null;
            }
            return ToDto(rest);
        }

        public async Task<RestaurantResponseDto?> UpdateAsync(int id, RestaurantUpdateDto dto)
        {
            Restaurant? rest = await _repository.GetByIdAsync(id);
            if(rest is null)
            {
                return null;
            }

            rest.Name = dto.Name;
            rest.Tagline = dto.Tagline;
            rest.ContactLink = dto.ContactLink;
            rest.Description = dto.Description;
            rest.Hours = dto.Hours;
            rest.Days = dto.Days;
            rest.Phone = dto.Phone;
            rest.Address = dto.Address;
            rest.FooterTagline = dto.FooterTagline;

            rest.UpdatedAt = DateTime.UtcNow;

            await _repository.UpdateAsync(rest);
            return ToDto(rest);


        }

        private static RestaurantResponseDto ToDto(Restaurant restaurant)
        {
            return new RestaurantResponseDto
            {
                Id = restaurant.Id,
                Name = restaurant.Name,
                Tagline = restaurant.Tagline,
                ContactLink = restaurant.ContactLink,
                Description = restaurant.Description,
                Hours = restaurant.Hours,
                Days = restaurant.Days,
                Phone = restaurant.Phone,
                Address = restaurant.Address,
                FooterTagline = restaurant.FooterTagline

            };
        }

    }
}