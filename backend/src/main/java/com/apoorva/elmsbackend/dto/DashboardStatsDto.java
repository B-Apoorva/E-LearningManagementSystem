package com.apoorva.elmsbackend.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsDto {
	
	private int modules;
	private int completedLessons;
	private int progress;
}
