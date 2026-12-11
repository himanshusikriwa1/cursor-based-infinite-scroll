
package com.learning.infinite_scroll.employee;

import java.io.Serializable;
import java.util.List;

public class EmployeePageResponse implements Serializable {

    private static final long serialVersionUID = 1L;

    private List<Employee> content;
    private Long nextCursor;
    private boolean hasMore;

    public EmployeePageResponse(
            List<Employee> content,
            Long nextCursor,
            boolean hasMore
    ) {
        this.content = content;
        this.nextCursor = nextCursor;
        this.hasMore = hasMore;
    }

    public List<Employee> getContent() {
        return content;
    }

    public Long getNextCursor() {
        return nextCursor;
    }

    public boolean isHasMore() {
        return hasMore;
    }
}
