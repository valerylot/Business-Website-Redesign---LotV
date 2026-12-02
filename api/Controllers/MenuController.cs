using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos;
using api.Services;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MenuController : ControllerBase
    {
        private readonly IMenuServices _services;
        public MenuController(IMenuServices services)
        {
            _services = services;
        }

        [HttpGet]
        public async Task<ActionResult<List<MenuResponseDto>>> GetAll()
        {
            return Ok(await _services.GetAllAsync());
        }

        [HttpGet("getbyid/{id}")]
        public async Task<ActionResult<MenuResponseDto>> GetById(int id)
        {
            MenuResponseDto? menu = await _services.GetByIdAsync(id);

            if(menu is null)
            {
                return NotFound();
            }

            return Ok(menu);
        }

        [HttpPost("add")]
        public async Task<ActionResult<MenuResponseDto>> AddMenu([FromBody] MenuCreateDto dto)
        {
            MenuResponseDto menu = await _services.CreateAsync(dto);

            return CreatedAtAction(
                nameof(GetById),
                new{id = menu.Id},
                menu
            );
        }

        [HttpPut("update/{id}")]
        public async Task<ActionResult<MenuResponseDto>> Update(int id, [FromBody] MenuUpdateDto dto)
        {
            MenuResponseDto? menu = await _services.UpdateAsync(id, dto);

            if(menu is null)
            {
                return NotFound();
            }

            return Ok(menu);
        }

        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            bool isDeleted = await _services.DeleteAsync(id);

            if (!isDeleted)
            {
                return NotFound();
            }
            return NoContent();
        }
    }
}