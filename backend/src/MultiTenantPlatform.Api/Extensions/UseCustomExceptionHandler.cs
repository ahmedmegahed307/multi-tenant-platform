using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;
using MultiTenantPlatform.Application.DTOs;
using Newtonsoft.Json;
using Serilog;

using System;
using System.Net;
using System.Threading.Tasks;

namespace MultiTenantPlatform.API.Extensions
{
    public static class UseCustomExceptionHandler
    {
        public static void UseCustomException(this IApplicationBuilder app)
        {
            app.UseExceptionHandler(config =>
            {
                config.Run(async context =>
                {
                    context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;
                    context.Response.ContentType = "application/json";
                    var error = context.Features.Get<IExceptionHandlerFeature>();
                    if (error != null)
                    {
                        var ex = error.Error;

                        // Log the error
                        Log.Error("Request: {Method} {Path} {Request} {RequestBody} {StatusCode}",
                          context.Request.Method,
                          context.Request.Path,
                          context.Request,
                          context.Request.Body,
                          context.Response.StatusCode
                        );

                        Log.Error(ex, ex.Message);

                        // Prepare the error response
                        var apiResponse = new ResponseDataDto
                        {
                            Success = false,
                            Code = HttpStatusCode.BadRequest,
                            Data = null,
                            Message = ex.Message,
                        };

                        await context.Response.WriteAsync(JsonConvert.SerializeObject(apiResponse));
                    }
                });
            });
        }
    }
}
